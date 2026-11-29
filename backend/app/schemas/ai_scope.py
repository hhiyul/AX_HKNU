"""사용자가 다음 요청에 적용하는 참고 범위. 모델이 소유 범위를 지정하지 않는다."""
from typing import Annotated, Literal

from pydantic import Field, StringConstraints

from app.schemas.common import RequestModel, Revision

# 상품기획은 product(제품)가 맡는다. 예전에 저장된 plan·economics는 services/reference_scope.normalize가 걸러낸다.
KINDS = ["project", "brand", "record", "document", "task", "ledger", "memo", "file", "product", "contact"]
RETIRED_KINDS = {"plan", "economics"}
SourceKind = Literal["project", "brand", "record", "document", "task", "ledger", "memo", "file", "product", "contact"]
SourceKey = Annotated[str, StringConstraints(min_length=1, max_length=200, pattern=r"^[a-zA-Z0-9_:.\-]+$")]


class ReferenceScope(RequestModel):
    kinds: list[SourceKind] = Field(default_factory=lambda: list(KINDS), max_length=10)
    excluded: list[SourceKey] = Field(default_factory=list, max_length=500)
    # 다른 대화 전체를 탐색하지 않고 사용자가 고른 메시지만 읽는다.
    message_ids: list[Annotated[str, StringConstraints(pattern=r"^[0-9a-f]{24}$")]] = Field(default_factory=list, max_length=20)


class ScopeSave(RequestModel):
    scope: ReferenceScope
    revision: Revision
