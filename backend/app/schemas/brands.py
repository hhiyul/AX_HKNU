from datetime import datetime
from typing import Literal

from pydantic import BaseModel

from app.schemas.common import LongText, RequestModel, ShortText, TextList

BrandType = Literal["new", "existing"]
DraftStatus = Literal["draft", "completed"]


class BrandCreate(RequestModel):
    # 이름과 소개만으로 브랜드를 만들 수 있다. 종류를 보내지 않으면 이미 운영 중인 브랜드로 본다.
    brand_type: BrandType = "existing"
    name: ShortText = None
    description: LongText = None
    target_customer: LongText = None
    keywords: TextList = []
    colors: TextList = []
    # 선택 정보: 차별점·제작 가치, 말투, 표현 예시, 피할 표현, 운영 정보(SNS·웹사이트·문의 연락처)
    value: LongText = None
    # 작가 활동명과 주요 제품·작업 분야(장신구·생활 소품…)
    artist_name: ShortText = None
    categories: TextList = []
    tones: TextList = []
    expression_example: LongText = None
    avoid_expressions: LongText = None
    sns_url: ShortText = None
    website: ShortText = None
    contact: ShortText = None


class BrandUpdate(RequestModel):
    # 보낸 필드만 저장한다. brand_type, keywords, colors, status는 null을 받지 않는다.
    brand_type: BrandType = None
    name: ShortText = None
    description: LongText = None
    target_customer: LongText = None
    keywords: TextList = None
    colors: TextList = None
    # 선택 정보: 차별점·제작 가치, 말투, 표현 예시, 피할 표현, 운영 정보(SNS·웹사이트·문의 연락처)
    value: LongText = None
    artist_name: ShortText = None
    categories: TextList = None
    tones: TextList = None
    expression_example: LongText = None
    avoid_expressions: LongText = None
    sns_url: ShortText = None
    website: ShortText = None
    contact: ShortText = None
    logo_asset_id: str | None = None
    status: DraftStatus = None


class BrandOut(BaseModel):
    id: str
    user_id: str
    brand_type: BrandType
    name: str | None = None
    description: str | None = None
    target_customer: str | None = None
    keywords: list[str]
    colors: list[str]
    value: str | None = None
    artist_name: str | None = None
    categories: list[str] = []
    tones: list[str] = []
    expression_example: str | None = None
    avoid_expressions: str | None = None
    sns_url: str | None = None
    website: str | None = None
    contact: str | None = None
    logo_asset_id: str | None = None
    status: DraftStatus
    created_at: datetime
    updated_at: datetime
