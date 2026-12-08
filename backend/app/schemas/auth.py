from datetime import datetime
from typing import Annotated, Literal

from pydantic import AfterValidator, BaseModel, EmailStr, Field

from app.schemas.common import CreatorName, RequestModel

NormalizedEmail = Annotated[EmailStr, AfterValidator(str.lower)]


class SignupRequest(RequestModel):
    email: NormalizedEmail
    password: str = Field(min_length=8, max_length=128)
    creator_name: CreatorName
    # 이메일로 받은 6자리 인증번호(POST /auth/signup/code)
    code: str = Field(pattern=r"^\d{6}$")


class SignupCodeRequest(RequestModel):
    email: NormalizedEmail


class PasswordCodeCheck(RequestModel):
    email: NormalizedEmail
    code: str = Field(pattern=r"^\d{6}$")


class PasswordReset(PasswordCodeCheck):
    password: str = Field(min_length=8, max_length=128)


class LoginRequest(RequestModel):
    email: NormalizedEmail
    password: str = Field(max_length=128)


class GoogleLoginRequest(RequestModel):
    # 구글이 화면에 준 ID 토큰(JWT)
    credential: str = Field(min_length=1, max_length=4096)


class GoogleConfigOut(BaseModel):
    client_id: str | None


Theme = Literal["light", "dark", "system"]


class Onboarding(RequestModel):
    """시작하기에서 고른 창작 분야·활동 단계·처음 할 일. AI가 답할 때 참고한다."""
    field: Annotated[str, Field(max_length=40)] | None = None
    status: Annotated[str, Field(max_length=40)] | None = None
    goal: Annotated[str, Field(max_length=60)] | None = None


class ProfileUpdate(RequestModel):
    # 보낸 필드만 바꾼다.
    creator_name: CreatorName | None = None
    # 화면 테마. system은 기기 설정을 따른다.
    theme: Theme | None = None
    onboarding: Onboarding | None = None


class EmailChange(RequestModel):
    # 지금 비밀번호를 확인한 뒤 바꾼다. 이메일 인증은 아직 없다.
    email: NormalizedEmail
    password: str = Field(max_length=128)


class PasswordChange(RequestModel):
    # 로그인한 채 설정 > 보안에서 새 비밀번호로 바꾼다(Figma GL-10: 새 비밀번호와 확인만 받음).
    password: str = Field(min_length=8, max_length=128)


class UserOut(BaseModel):
    id: str
    email: str
    creator_name: str
    theme: Theme = "system"
    onboarding: Onboarding | None = None
    # 프로필 사진 주소(GET /profile/photo). 없으면 기본 이미지.
    photo_url: str | None = None
    created_at: datetime
    updated_at: datetime
