from datetime import date, datetime
from typing import Annotated, Any, Literal

from pydantic import BaseModel, Field, StringConstraints, field_validator

from app.schemas.common import LongText, RequestModel, Revision

Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]
Step = Annotated[str, Field(min_length=1, max_length=50)]
IdList = Annotated[list[str], Field(max_length=50)]
# AI가 함께 읽는 참고 프로젝트는 5개까지
MAX_CHIP_REFS = 5
ChipRefs = Annotated[list[str], Field(max_length=MAX_CHIP_REFS)]
# 진행 단계. 사용자가 직접 바꾸며 작성률에 따라 자동으로 바뀌지 않는다.
Stage = Literal["planning", "prototype", "ready", "selling"]
# active 진행 중, archived 보관함, trash 휴지통
Status = Literal["active", "archived", "trash"]
# 프로젝트 목적(펀딩·SNS 홍보·전시·직접 입력한 목적). 여러 개를 고를 수 있다.
MAX_PURPOSES = 10
Purpose = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=50)]
Purposes = Annotated[list[Purpose], Field(max_length=MAX_PURPOSES)]
# 이 프로젝트에서 이루고 싶은 결과
Goal = Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)]


def unique_purposes(purposes: list[str] | None) -> list[str] | None:
    """앞뒤 공백을 지운 뒤 같은 목적은 한 번만 남긴다(처음 순서 유지)."""
    return list(dict.fromkeys(purposes)) if purposes is not None else None


# 프로젝트는 이름만 있으면 시작할 수 있다. 브랜드 연결은 선택이다.
class ProjectCreate(RequestModel):
    name: Name
    brand_id: str | None = None
    description: LongText = None
    # 마지막으로 작업하던 화면. 재방문 때 이어서 열 위치로 쓴다.
    current_step: Step = "overview"
    stage: Stage = "planning"
    # 프로젝트 만들기 화면의 목적·목표·목표일. 모두 선택이다.
    purposes: Purposes = []
    goal: Goal | None = None
    target_date: date | None = None
    # 필요한 결과물(상세페이지·SNS 글·사업계획서…). 여러 개를 고를 수 있다.
    deliverables: Purposes = []

    @field_validator("purposes", "deliverables")
    @classmethod
    def _unique_purposes(cls, purposes: list[str] | None) -> list[str] | None:
        return unique_purposes(purposes)


class ProjectUpdate(RequestModel):
    # 보낸 필드만 저장한다. brand_id, description, note는 null을 보내면 비운다. 나머지는 null을 받지 않는다.
    revision: Revision
    name: Name = None
    brand_id: str | None = None
    description: LongText = None
    current_step: Step = None
    stage: Stage = None
    # 보관(archived), 휴지통으로 이동(trash), 복원(active)
    status: Status = None
    # 나만의 메모장
    note: LongText = None
    # AI 채팅 설정: 웹 검색 사용, 참고할 내 파일, 읽기 전용으로 참고할 다른 프로젝트
    search_enabled: bool = None
    file_refs: IdList = None
    chip_refs: ChipRefs = None
    # 목적·목표·목표일. goal·target_date는 null을 보내면 비운다. 목적을 모두 지우려면 []를 보낸다.
    purposes: Purposes = None
    goal: Goal | None = None
    target_date: date | None = None
    deliverables: Purposes = None

    @field_validator("purposes", "deliverables")
    @classmethod
    def _unique_purposes(cls, purposes: list[str] | None) -> list[str] | None:
        return unique_purposes(purposes)


class ProjectOut(BaseModel):
    id: str
    user_id: str
    brand_id: str | None = None
    name: str | None = None
    description: str | None = None
    current_step: str
    stage: Stage = "planning"
    status: Status
    # 브랜드 공통 작업 공간(브랜드마다 하나, 프로젝트 목록에는 나오지 않음)
    common: bool = False
    archived_at: datetime | None = None
    deleted_at: datetime | None = None
    note: str | None = None
    # 다음에 해야 할 일. AI 파이프라인이 채운다.
    next_action: str | None = None
    # 최근 작업 20건. 최신이 먼저다.
    recent: list[dict[str, Any]] = []
    search_enabled: bool = False
    file_refs: list[str] = []
    chip_refs: list[str] = []
    # 목적(여러 개)·목표·목표일(YYYY-MM-DD). 예전에 만든 프로젝트에는 없어서 기본값으로 채운다.
    purposes: list[str] = []
    goal: str | None = None
    target_date: date | None = None
    deliverables: list[str] = []
    message_count: int = 0
    # 지금 답변을 만드는 AI 실행 id. 화면이 새로고침 뒤에도 진행 중인 답변을 이어 받는 데 쓴다.
    active_run: str | None = None
    revision: int = 1
    created_at: datetime
    updated_at: datetime
