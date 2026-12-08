"""'AI 도움' 수정안: 칸 하나의 글을 받아 수정안 글만 돌려준다. 저장은 하지 않는다."""
from fastapi import APIRouter, Depends

from app.deps import Workspace
from app.schemas.ai_suggest import SuggestIn, SuggestOut
from app.services import ai_suggest

router = APIRouter(prefix="/projects/{project_id}/ai", tags=["ai"])


@router.post("/suggest", response_model=SuggestOut)
async def suggest(body: SuggestIn, ws: Workspace = Depends()):
    return await ai_suggest.suggest(ws.db, ws.user_id, ws.project, body)
