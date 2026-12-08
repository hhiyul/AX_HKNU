from typing import Literal

from pydantic import BaseModel, Field

from app.schemas.common import RequestModel


class ContextLine(RequestModel):
    # 화면에서 함께 보이는 값(같은 단계의 다른 칸, 제품 정보, 금액 등). 수정안의 근거로만 쓴다.
    label: str = Field(max_length=100)
    value: str = Field(max_length=2000)


class SuggestIn(RequestModel):
    kind: Literal["product", "sns", "accounting", "doc", "schedule"]
    # 고칠 칸 이름(예: '제품 소개', '메모')
    field: str = Field(min_length=1, max_length=100)
    text: str = Field(default="", max_length=8000)
    request: str | None = Field(default=None, max_length=1000)
    context: list[ContextLine] = Field(default_factory=list, max_length=20)


class SuggestOut(BaseModel):
    text: str
    # 로컬 모의 AI의 답이면 true
    demo: bool = False
