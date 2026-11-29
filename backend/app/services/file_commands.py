"""채팅에서 사용자가 "이 내용 PDF로 만들어줘"라고 하면 AI가 내려받을 수 있는 파일을 실제로 만든다(make_file).

- 파일을 달라는 요청이 분명할 때만 도구를 준다(is_file_request). "PDF는 어떻게 만들어?" 같은 질문에는 주지 않는다.
- AI가 Markdown 본문을 넘기면 산출물 내보내기와 같은 변환기(app.ai.export: Pandoc·LibreOffice)로 md·txt·docx·pdf를 만든다.
- 만든 파일은 프로젝트 파일(assets, source="ai")로 저장하고, 답변 메시지의 files에 {id, file_name, format, mime_type}을 남긴다.
- 변환에 실패하거나 프로젝트 파일 수가 가득 차면 저장하지 않고 이유를 AI에게 돌려준다.
"""
import asyncio
import re
from datetime import datetime, timezone

from bson import ObjectId
from pymongo.asynchronous.database import AsyncDatabase

from app.ai.context import ContextError
from app.ai.export import FORMATS, ExportError, export
from app.services.assets import MAX_PROJECT_ASSETS
from app.storage import delete_file, save_file

MAX_FILES_PER_RUN = 3
MAX_TITLE = 80
MAX_CONTENT = 50000
MAX_OUTPUT_BYTES = 10 * 1024 * 1024
DEFAULT_TITLE = "AI 파일"
FILE_FORMATS = ("pdf", "docx", "md", "txt")

MAKE_FILE_TOOL = {
    "type": "function",
    "name": "make_file",
    "description": (
        "Create a downloadable file (pdf, docx, md or txt) for the user. Use only when the user explicitly asks in "
        "the current message for a file such as PDF, Word/DOCX, Markdown or text. Write the complete file body in "
        "Korean Markdown (headings, lists, tables) using the conversation and project information; do not invent "
        "facts. The title becomes the file name. After the call, tell the user briefly which file was made, or why "
        "it failed, using only the tool result. Do not paste links; the app shows a download button."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "format": {"type": "string", "enum": list(FILE_FORMATS)},
            "title": {"type": "string"},
            "content": {"type": "string"},
        },
        "required": ["format", "title", "content"],
        "additionalProperties": False,
    },
    "strict": True,
}

_FORMAT = r"(?:pdf|docx|워드|word|마크다운|markdown|\bmd\b|txt|텍스트\s*파일|문서\s*파일)"
_ACT = r"(?:만들어|뽑아|뱉어|내보내|변환|바꿔|저장해|줘|주세요|줄래|다운)"
_NEGATION = r"(?:(?:만들|뽑|주|하|내보내)지\s*말|말고|필요\s*없)"


def is_file_request(text: str) -> bool:
    """사용자가 파일을 만들어 달라고 했는가. "PDF는 어떻게 만들어?", "PDF로 만들지 말고"는 아니다."""
    if re.search(_NEGATION, text):
        return False
    return bool(re.search(_FORMAT, text, re.IGNORECASE) and re.search(_ACT, text))


def clean_title(title: str) -> str:
    """파일 이름으로 쓸 수 있게 경로 구분자·예약 문자·제어 문자를 지운다."""
    name = re.sub(r'[\\/:*?"<>|\x00-\x1f\x7f]', " ", title or "")
    name = re.sub(r"\.{2,}", ".", name)
    name = re.sub(r"\s+", " ", name).strip(" .")
    return name[:MAX_TITLE].strip(" .") or DEFAULT_TITLE


def parse_args(args) -> tuple[str, str, str]:
    """도구 인자 형식이 틀리면 실행 오류로 본다. (format, title, content)."""
    if not isinstance(args, dict) or set(args) != {"format", "title", "content"}:
        raise ContextError("INVALID_TOOL_ARGUMENTS")
    fmt, title, content = args["format"], args["title"], args["content"]
    if not all(isinstance(value, str) for value in (fmt, title, content)):
        raise ContextError("INVALID_TOOL_ARGUMENTS")
    return fmt.lower(), clean_title(title), content[:MAX_CONTENT]


def _failed(reason: str) -> dict:
    return {
        "status": "failed",
        "reason": reason,
        "message": "파일을 만들지 못했습니다. 사용자에게 이유를 알리고, 필요하면 다른 형식(md, txt)을 제안하세요.",
    }


class FileMaker:
    """이번 실행에서 AI가 만든 파일. 실행 하나마다 하나."""

    def __init__(self, db: AsyncDatabase, user_id: ObjectId, project_id: ObjectId, run_id):
        self.db = db
        self.user_id = user_id
        self.project_id = project_id
        self.run_id = str(run_id)
        self.files: list[dict] = []

    async def make(self, args) -> dict:
        fmt, title, content = parse_args(args)
        if fmt not in FILE_FORMATS:
            return _failed("UNSUPPORTED_FORMAT")
        if not content.strip():
            return _failed("EMPTY_CONTENT")
        if len(self.files) >= MAX_FILES_PER_RUN:
            return _failed("TOO_MANY_FILES")
        if await self.db.assets.count_documents({"project_id": self.project_id}) >= MAX_PROJECT_ASSETS:
            return _failed("ASSET_LIMIT")
        try:
            data, mime_type = await asyncio.to_thread(export, content, fmt)
        except ExportError as exc:
            return _failed(str(exc))
        except ValueError:
            return _failed("UNSUPPORTED_FORMAT")
        if len(data) > MAX_OUTPUT_BYTES:
            return _failed("FILE_TOO_LARGE")
        view = await self._save(f"{title}.{fmt}", fmt, mime_type or FORMATS[fmt], data)
        self.files.append(view)
        return {"status": "created", "file": view, "message": "파일을 만들었습니다. 화면에 내려받기 버튼이 보입니다."}

    async def _save(self, file_name: str, fmt: str, mime_type: str, data: bytes) -> dict:
        asset_id = ObjectId()
        now = datetime.now(timezone.utc)
        asset = {
            "_id": asset_id, "user_id": self.user_id, "brand_id": None, "project_id": self.project_id,
            "ai_job_id": None, "asset_type": "document", "source": "ai",
            "file_url": f"/assets/{asset_id}/file", "file_name": file_name, "mime_type": mime_type,
            "source_run_id": self.run_id, "created_at": now, "updated_at": now,
        }
        await save_file(asset_id, data)
        try:
            await self.db.assets.insert_one(asset)
        except Exception:
            await delete_file(asset_id)
            raise
        return {"id": str(asset_id), "file_name": file_name, "format": fmt, "mime_type": mime_type}
