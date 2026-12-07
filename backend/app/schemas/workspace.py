"""프로젝트 작업실: 글(AI 정리 내용·산출물), AI 채팅, 개요."""
from datetime import datetime
from typing import Annotated, Any, Literal

from pydantic import BaseModel, Field, StringConstraints

from app.schemas.common import RequestModel, Revision
from app.schemas.projects import IdList

Title = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]
# 내용은 다듬지 않고 받은 그대로 저장한다. 종류별 길이 제한은 services/items.py의 RULES에 있다.
Content = Annotated[str, StringConstraints(max_length=50000)]

# ---------- 글 ----------

# record AI와 함께 정리한 내용, document 산출물 (상품기획은 제품 정보가 맡는다)
ItemKind = Literal["record", "document"]


class ItemSave(RequestModel):
    # content와 title은 보내지 않으면 그대로 둔다.
    content: Content = None
    title: Title = None
    # 산출물 편집기의 임시 저장. 저장된 문서는 그대로 두고 draft만 바꾼다.
    as_draft: bool = False
    revision: Revision


class ItemCreate(RequestModel):
    # message_id의 답변에 문서 초안이 있으면 title과 content를 생략할 수 있다.
    title: Title = None
    content: Content = None
    # 이 글을 저장한 AI 답변. 같은 답변을 다시 검수하면 기존 정리 내용을 고친다.
    message_id: str = None


class ItemDraft(BaseModel):
    title: str | None = None
    content: str
    updated_at: datetime


class ItemOut(BaseModel):
    kind: ItemKind
    key: str
    title: str | None = None
    # 저장된 글은 늘 WRITTEN이다(예전 기획 항목의 SKIPPED 값은 없어졌다).
    state: Literal["WRITTEN"]
    content: str | None = None
    message_id: str | None = None
    # 산출물 편집기에서 아직 저장하지 않은 변경 내용
    draft: ItemDraft | None = None
    revision: int
    updated_at: datetime | None = None


# ---------- AI 채팅 ----------


class MessageCreate(RequestModel):
    content: Annotated[str, StringConstraints(min_length=1, max_length=20000)]
    asset_ids: IdList = []


class MessageOut(BaseModel):
    id: str
    project_id: str
    ordinal: int
    role: Literal["USER", "ASSISTANT"]
    content: str
    asset_ids: list[str]
    completion: Literal["COMPLETE", "PARTIAL", "UNKNOWN"]
    # AI가 만든 문서 초안 {title, content, sources}
    doc: dict[str, Any] | None = None
    # AI가 만든 기록 검토안 {title, content}. "검수하고 저장하기"의 기본값
    record_draft: dict[str, Any] | None = None
    # 항목별 AI(document_assist)·할 일 제안(task_proposal)의 연결 정보
    purpose: str | None = None
    # 채팅 대화. 항목별 AI·할 일 제안 메시지는 null
    conversation_id: str | None = None
    target_doc_id: str | None = None
    target_section_id: str | None = None
    request_id: str | None = None
    # Restored terminal status, including runs with no assistant message.
    run_outcome: dict[str, Any] | None = None
    # 항목별 AI 후보 {doc_id, section_id, base_revision, base_draft_revision, text, references}
    candidate: dict[str, Any] | None = None
    # 할 일 후보 [{proposal_id, title, suggested_date, note, task_id, task_status}]. 등록했으면 task_id가 있다
    proposals: list[dict[str, Any]] | None = None
    # 채팅에서 AI가 사용자 요청대로 실제 등록한 일정 [{id, title, date}]
    registered_tasks: list[dict[str, Any]] = []
    # 채팅에서 AI가 사용자 요청대로 만든 내려받기 파일 [{id, file_name, format, mime_type}]
    files: list[dict[str, Any]] = []
    source_keys: list[str] = []
    source_manifest: list[dict[str, Any]] = []
    assist_action: str | None = None
    checked_revision: int | None = None
    continuation_of: str | None = None
    # 이 답변에서 저장한 정리 내용과 산출물. 저장하지 않았으면 null.
    record_key: str | None = None
    doc_key: str | None = None
    created_at: datetime


# ---------- 개요 · 맥락 · 요청 결과 ----------


class OverviewOut(BaseModel):
    project: dict[str, Any]
    brand: dict[str, Any] | None = None
    # 상품기획 = 제품. {total, registered}
    products: dict[str, int]
    counts: dict[str, int]
    active_jobs: int


class ProjectionOut(BaseModel):
    project_id: str
    # 포함된 섹션들의 버전을 묶은 값. 같으면 그 사이에 바뀐 것이 없다.
    bundle_revision: str
    sections: dict[str, Any]


class RequestOut(BaseModel):
    key: str
    state: Literal["PROCESSING", "APPLIED", "NOT_APPLIED"]
    error: dict[str, Any] | None = None
    result: Any = None
    created_at: datetime
