"""등록한 제품의 제작·판매·재고 조정 기록과 판매 입금 API의 요청."""
import datetime as dt
from typing import Annotated, Literal

from pydantic import Field, StringConstraints, model_validator

from app.schemas.common import RequestModel

RecordType = Literal["production", "sale", "adjust"]
Won = Annotated[int, Field(strict=True, ge=0, le=10**12)]
Count = Annotated[int, Field(strict=True, ge=1, le=10**9)]
Memo = Annotated[str, StringConstraints(strip_whitespace=True, max_length=500)]
ShortName = Annotated[str, StringConstraints(strip_whitespace=True, max_length=200)]


class StockLine(RequestModel):
    # 제품 옵션의 순서(0부터). 수량을 입력한 옵션만 보낸다.
    option_index: Annotated[int, Field(ge=0, le=99)]
    quantity: Count
    # 판매 기록의 실제 단가. 비우면 옵션 판매가(없으면 기본 판매가)
    unit_price: Won | None = None


class StockRecordCreate(RequestModel):
    type: RecordType
    date: dt.date
    lines: Annotated[list[StockLine], Field(min_length=1, max_length=100)]
    note: Memo = ""
    # 재고 조정: 증가·감소와 사유(필수)
    direction: Literal["increase", "decrease"] | None = None
    reason: ShortName = ""
    # 판매: 거래처(선택)와 판매하면서 받은 입금
    contact_id: str | None = None
    contact_name: ShortName = ""
    paid_amount: Won = 0
    paid_date: dt.date | None = None

    @model_validator(mode="after")
    def check(self):
        indexes = [line.option_index for line in self.lines]
        if len(set(indexes)) != len(indexes):
            raise ValueError("같은 옵션을 두 번 보낼 수 없습니다.")
        if self.type == "adjust" and (self.direction is None or not self.reason):
            raise ValueError("재고 조정은 증감 방향과 사유가 필요합니다.")
        if self.type != "sale" and (self.paid_amount or self.contact_id or self.contact_name):
            raise ValueError("입금과 거래처는 판매 기록에만 적습니다.")
        if self.type != "sale" and any(line.unit_price is not None for line in self.lines):
            raise ValueError("단가는 판매 기록에만 적습니다.")
        if self.paid_amount and self.paid_date is None:
            raise ValueError("입금액이 있으면 입금일을 입력해 주세요.")
        return self


class PaymentCreate(RequestModel):
    amount: Annotated[int, Field(strict=True, ge=1, le=10**12)]
    date: dt.date
    note: Memo = ""
