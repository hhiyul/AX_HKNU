"""채팅에서 사용자가 직접 "~날에 ~ 일정 등록해줘"라고 하면 AI가 일정을 실제로 만든다(register_tasks).

- 등록 의도가 분명한 요청에만 도구를 준다. 그 밖에는 기존처럼 suggest_tasks(후보만, 등록 없음)를 쓴다.
- 날짜는 YYYY-MM-DD, 오늘(한국 날짜)부터 약 3년(MAX_DAYS_AHEAD) 안이어야 한다. 틀린 항목은 만들지 않고 이유를 AI에게 돌려준다.
- 같은 실행에서 같은 제목·날짜를 다시 등록하면 기존 일정을 돌려준다(source_command_key 고유 색인).
"""
import datetime as dt
import re

from bson import ObjectId
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.ai.context import ContextError
from app.services import home
from app.services.store import utcnow

MAX_TASKS = 5
MAX_TITLE = 200
MAX_NOTE = 1000
MAX_DAYS_AHEAD = 3 * 366

REGISTER_TOOL = {
    "type": "function",
    "name": "register_tasks",
    "description": (
        "Actually create schedule entries (tasks) on the user's calendar. Use only when the user explicitly asks in "
        "the current message to register, add or put a task or event on a date. Convert relative dates (내일, 다음 주 "
        "금요일) to YYYY-MM-DD using the supplied today entry. If the date is missing or ambiguous, do not call this "
        "tool; ask the user for the date. Titles in Korean, short. After the call, tell the user exactly which tasks "
        "were registered and which failed, using only the tool result."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "tasks": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "title": {"type": "string"},
                        "date": {"type": "string"},
                        "note": {"type": "string"},
                    },
                    "required": ["title", "date", "note"],
                    "additionalProperties": False,
                },
            }
        },
        "required": ["tasks"],
        "additionalProperties": False,
    },
    "strict": True,
}

_SUBJECT = r"(?:일정|할\s*일|스케줄|캘린더|달력|약속|미팅|회의|마감|데드라인)"
_DATE = (
    r"(?:\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\s*월\s*\d{1,2}\s*일|\d{1,2}\s*일(?:에|날)|오늘|내일|모레|글피"
    r"|(?:이번|다음|담)\s*주|[월화수목금토일]요일)"
)
_ACT = r"(?:등록|추가|넣어|잡아|저장해|기록해|만들어)"
_NEGATION = r"(?:하지\s*말|말고|하지\s*마|안\s*해도|필요\s*없)"


def is_task_registration_request(text: str) -> bool:
    """사용자가 일정을 실제로 만들어 달라고 했는가. "등록된 일정 보여줘", "등록하지 말고"는 아니다."""
    if re.search(_ACT + r".{0,6}" + _NEGATION, text):
        return False
    act = re.search(_ACT + r"\s*(?:해|줘|주세요|해\s*줘|해\s*주|줄래|하자|해라|\b)", text)
    if not act:
        return False
    return bool(re.search(_SUBJECT, text) or re.search(_DATE, text))


def _parse_date(value: str, today: dt.date) -> tuple[str | None, str | None]:
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return None, "INVALID_DATE"
    try:
        date = dt.date.fromisoformat(value)
    except ValueError:
        return None, "INVALID_DATE"
    if date < today:
        return None, "PAST_DATE"
    if date > today + dt.timedelta(days=MAX_DAYS_AHEAD):
        return None, "TOO_FAR"
    return date.isoformat(), None


def parse_items(args) -> list[dict]:
    """도구 인자 형식이 틀리면 실행 오류, 항목별 날짜 문제는 failed로 돌려준다."""
    items = args.get("tasks") if isinstance(args, dict) and set(args) == {"tasks"} else None
    if not isinstance(items, list) or not items:
        raise ContextError("INVALID_TOOL_ARGUMENTS")
    parsed = []
    for item in items[:MAX_TASKS]:
        if not isinstance(item, dict) or not isinstance(item.get("title"), str) or not isinstance(item.get("note", ""), str):
            raise ContextError("INVALID_TOOL_ARGUMENTS")
        parsed.append({"title": item["title"].strip()[:MAX_TITLE], "date": item.get("date"),
                       "note": item.get("note", "")[:MAX_NOTE]})
    return parsed


class TaskRegistrar:
    """이번 실행에서 AI가 만든 일정. 실행 하나마다 하나."""

    def __init__(self, db: AsyncDatabase, user_id: ObjectId, project_id: ObjectId, run_id, conversation_id=None):
        self.db = db
        self.user_id = user_id
        self.project_id = project_id
        self.run_id = str(run_id)
        self.conversation_id = conversation_id
        self.registered: list[dict] = []

    async def register(self, args) -> dict:
        items = parse_items(args)
        today = home.korean_today()
        registered, failed = [], []
        for item in items:
            if not item["title"]:
                failed.append({"title": item["title"], "date": item["date"], "reason": "EMPTY_TITLE"})
                continue
            date, reason = _parse_date(item["date"], today)
            if reason:
                failed.append({"title": item["title"], "date": item["date"], "reason": reason})
                continue
            task, existing = await self._create(item["title"], date, item["note"])
            view = {"id": str(task["_id"]), "title": task["title"], "date": task["date"], "existing": existing}
            registered.append(view)
            if not existing:
                self.registered.append({k: view[k] for k in ("id", "title", "date")})
        return {
            "status": "registered" if registered else "not_registered",
            "registered": registered,
            "failed": failed,
            "message": "registered 항목만 실제 일정으로 저장됐습니다. failed 항목은 저장되지 않았으니 사용자에게 날짜를 다시 물어보세요.",
        }

    async def _create(self, title: str, date: str, note: str) -> tuple[dict, bool]:
        key = f"{self.run_id}:{date}:{title}"
        found = await self.db.tasks.find_one({"user_id": self.user_id, "source_command_key": key})
        if found:
            return found, True
        now = utcnow()
        task = {
            "user_id": self.user_id, "project_id": self.project_id, "title": title, "date": date, "note": note,
            "done": False, "source_doc_id": None, "source_section_id": None, "source_proposal_id": None,
            "deleted_at": None, "revision": 1, "created_at": now, "updated_at": now, "purpose_ids": [],
            "source_conversation_id": self.conversation_id, "source_message_id": None,
            "source_run_id": self.run_id, "source_command_key": key,
        }
        try:
            task["_id"] = (await self.db.tasks.insert_one(task)).inserted_id
        except DuplicateKeyError:
            return await self.db.tasks.find_one({"user_id": self.user_id, "source_command_key": key}), True
        return task, False
