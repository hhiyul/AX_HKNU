"""SNS 글 API의 요청."""
import datetime as dt
from typing import Annotated, Literal

from pydantic import Field, StringConstraints

from app.schemas.common import RequestModel, Revision

Purpose = Literal["제품 소개", "펀딩 안내", "제작 과정"]
Tone = Literal["브랜드 말투 사용", "담백하게", "친근하게"]
Length = Literal["짧게", "보통", "길게"]
Title = Annotated[str, StringConstraints(strip_whitespace=True, max_length=200)]
IdList = Annotated[list[str], Field(max_length=20)]


class SnsCreate(RequestModel):
    # 작성 조건. 참고 제품은 이 프로젝트(또는 같은 브랜드)의 등록 완료 제품
    product_ids: IdList = []
    purpose: Purpose = "제품 소개"
    tone: Tone = "브랜드 말투 사용"
    length: Length = "보통"
    request: Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)] = ""
    conversation_id: str | None = None
    # false면 AI 초안 없이 빈 글로 만든다.
    generate: bool = True


class SnsImage(RequestModel):
    asset_id: str
    # 공개 본문·복사·내려받기에 넣지 않는 내부 메모
    memo: Annotated[str, StringConstraints(max_length=200)] = ""


class SnsSave(RequestModel):
    revision: Revision
    title: Title | None = None
    body: Annotated[str, StringConstraints(max_length=5000)] | None = None
    hashtags: Annotated[str, StringConstraints(strip_whitespace=True, max_length=500)] | None = None
    # 게시 이미지(순서대로)
    images: Annotated[list[SnsImage], Field(max_length=20)] | None = None
    # saved: 문서에 저장(본문과 게시 이미지 1개 이상 필요)
    status: Literal["draft", "saved"] | None = None


class SnsTask(RequestModel):
    title: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]
    date: dt.date
