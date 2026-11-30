"""SNS 글 API. 자동으로 게시하지 않고, 게시할 일을 일정으로 연결한다."""
from fastapi import APIRouter, Depends, Query

from app.deps import Once, Workspace
from app.schemas import sns as schema
from app.schemas.common import Revision, RequestModel, to_api
from app.services import sns

router = APIRouter(prefix="/projects/{project_id}/sns-posts", tags=["sns"])


class RevisionOnly(RequestModel):
    revision: Revision


@router.get("")
async def list_posts(status: str = Query("active", pattern="^(active|trash)$"), ws: Workspace = Depends()):
    return to_api(await sns.list_posts(ws.db, ws.project_id, status))


@router.post("", status_code=201)
async def create_post(body: schema.SnsCreate, once: Once = Depends(), ws: Workspace = Depends()):
    """작성 조건으로 글을 만들고 AI 초안을 채운다. 초안을 못 만들면 draft_error와 함께 빈 본문으로 만든다."""
    return to_api(await once.run(lambda: sns.create_post(ws.db, ws.project, ws.user_id, body)))


@router.get("/{post_id}")
async def get_post(post_id: str, ws: Workspace = Depends()):
    return to_api(await sns.get_post(ws.db, ws.project_id, post_id))


@router.put("/{post_id}")
async def update_post(post_id: str, body: schema.SnsSave, ws: Workspace = Depends()):
    """보낸 필드만 저장한다. status saved는 본문과 게시 이미지 1개 이상이 있어야 한다."""
    return to_api(await sns.update_post(ws.db, ws.project, ws.user_id, post_id, body))


@router.post("/{post_id}/regenerate")
async def regenerate(post_id: str, body: RevisionOnly, ws: Workspace = Depends()):
    """같은 작성 조건으로 AI 초안을 다시 만들어 본문·해시태그를 바꾼다."""
    return to_api(await sns.regenerate(ws.db, ws.project, ws.user_id, post_id, body.revision))


@router.delete("/{post_id}", status_code=204)
async def trash_post(post_id: str, ws: Workspace = Depends()):
    await sns.set_trashed(ws.db, ws.project_id, post_id, True)


@router.post("/{post_id}/restore")
async def restore_post(post_id: str, ws: Workspace = Depends()):
    return to_api(await sns.set_trashed(ws.db, ws.project_id, post_id, False))


@router.post("/{post_id}/task", status_code=201)
async def link_task(post_id: str, body: schema.SnsTask, ws: Workspace = Depends()):
    """게시할 일을 일정으로 등록한다. 이미 연결된 일이 있으면 그 일을 돌려준다(task.existing: true)."""
    return to_api(await sns.link_task(ws.db, ws.project_id, ws.user_id, post_id, body))
