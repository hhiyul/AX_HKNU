"""항목형 전용 문서 API의 요청·응답."""
from datetime import datetime
from typing import Annotated, Literal

from pydantic import BaseModel, Field, StringConstraints

from app.schemas.common import RequestModel, Revision
from app.schemas.projects import IdList
from app.schemas.ai_scope import ReferenceScope

TemplateId = Literal["funding", "business_plan"]
DocTitle = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]
SectionText = Annotated[str, StringConstraints(max_length=20000)]


class DocCreate(RequestModel):
    # 모르는 틀은 서비스가 422 UNKNOWN_TEMPLATE로 알린다.
    template_id: str
    title: DocTitle | None = None
    origin_message_id: str | None = None
    product_ids: IdList = []


Slider = Annotated[int, Field(ge=-100, le=100)]
SliderName = Literal["노출", "대비", "채도", "온도", "색조", "하이라이트", "그림자", "명도"]


class ImageEdit(RequestModel):
    # 원본 파일은 그대로 두고 편집값만 저장한다. 화면과 미리보기가 이 값으로 편집본을 보여준다.
    preset: Literal["원본", "따뜻한", "흑백", ""] = "원본"
    values: dict[SliderName, Slider] = {}
    rotate: Annotated[int, Field(ge=-270, le=270, multiple_of=90)] = 0
    crop: bool = False
    ratio: Literal["원본 비율", "1:1", "4:3"] = "원본 비율"


class DocImage(RequestModel):
    asset_id: str
    edit: ImageEdit = ImageEdit()


class DocImagesSave(RequestModel):
    images: Annotated[list[DocImage], Field(max_length=30)]
    revision: Revision


class DocRename(RequestModel):
    title: DocTitle
    revision: Revision


class DraftSave(RequestModel):
    text: SectionText
    draft_revision: Revision


class SectionSave(RequestModel):
    text: SectionText
    # 보내지 않으면 자료 연결은 그대로 둔다.
    material_ids: IdList | None = None
    revision: Revision


class SectionReview(RequestModel):
    revision: Revision


class Progress(BaseModel):
    required_total: int
    required_reviewed: int
    optional_total: int
    optional_reviewed: int


class SectionOut(BaseModel):
    section_id: str
    title: str
    question: str
    guide: str
    required: bool
    # UNWRITTEN 미작성, WRITING 작성 중, REVIEWED 검토 완료
    state: Literal["UNWRITTEN", "WRITING", "REVIEWED"]
    text: str
    draft: str | None = None
    has_draft: bool
    draft_revision: int
    revision: int
    reviewed_revision: int | None = None
    material_ids: list[str] = []
    updated_at: datetime | None = None


class DocSummaryOut(BaseModel):
    id: str
    project_id: str
    title: str
    template_id: str
    template_version: int
    last_section_id: str | None = None
    last_section_title: str | None = None
    status: Literal["active", "trash"]
    deleted_at: datetime | None = None
    progress: Progress
    revision: int
    created_at: datetime
    updated_at: datetime


class DocOut(DocSummaryOut):
    sections: list[SectionOut]
    origin_message_id: str | None = None
    origin_conversation_id: str | None = None
    product_snapshots: list[dict] = []
    purpose_ids: list[str] = []
    # 문서에 쓰는 이미지와 편집값 [{asset_id, edit}]
    images: list[dict] = []


class PreviewOut(BaseModel):
    doc_id: str
    title: str
    text: str
    # 임시 입력은 제외하고 현재 저장본을 미리보기·내보내기한다.
    has_unsaved_drafts: bool


class Reference(RequestModel):
    # section 같은 문서의 다른 항목, brand 연결 브랜드, product 제품(상품기획), record AI와 함께 정리한 내용,
    # message 대화 메시지, note 사용자가 적은 발췌, file 내 파일, contact 거래처
    type: Literal["section", "brand", "record", "message", "note", "file", "product", "contact"]
    id: str | None = None
    text: Annotated[str, StringConstraints(max_length=5000)] | None = None


class AssistRequest(RequestModel):
    # draft 초안 만들기, refine 현재 글 다듬기
    action: Literal["draft", "refine", "check"]
    request: Annotated[str, StringConstraints(max_length=2000)] = ""
    references: Annotated[list[Reference], Field(max_length=20)] | None = None


class AssistContextSave(RequestModel):
    references: Annotated[list[Reference], Field(max_length=20)]
    scope: ReferenceScope
    revision: Revision


class ApplyCandidate(RequestModel):
    message_id: str
    draft_revision: Revision
    # 후보를 만든 뒤 글이 바뀌었어도 적용하려면 true
    confirm: bool = False


class RunStarted(BaseModel):
    run_id: str


class ProposalRequest(RequestModel):
    request: Annotated[str, StringConstraints(max_length=2000)] = ""
    references: Annotated[list[Reference], Field(max_length=20)] | None = None
