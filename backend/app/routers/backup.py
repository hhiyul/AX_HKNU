"""전체 작업 백업: 계정의 모든 자료와 파일을 zip 하나로 내려받고, 그 zip에서 빠진 자료를 되살린다."""
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, File, UploadFile
from fastapi.responses import StreamingResponse
from pymongo.asynchronous.database import AsyncDatabase

from app.db import get_db
from app.deps import current_user
from app.services import backup

router = APIRouter(prefix="/backup", tags=["backup"])


@router.get("")
async def download_backup(user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    out, counts = await backup.build(db, user)
    name = f"ax-studio-backup-{datetime.now(timezone.utc):%Y%m%d}.zip"

    def chunks():
        try:
            while block := out.read(1024 * 1024):
                yield block
        finally:
            out.close()

    headers = {"Content-Disposition": f'attachment; filename="{name}"', "X-Backup-Counts": backup.summary_header(counts),
               "Cache-Control": "no-store"}
    return StreamingResponse(chunks(), media_type="application/zip", headers=headers)


@router.post("/restore")
async def restore_backup(file: UploadFile = File(...), user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    # 올린 파일은 디스크에 받아 둔 채로 연다(200MB를 메모리에 통째로 읽지 않는다).
    if file.size is not None and file.size > backup.MAX_RESTORE_BYTES:
        raise backup._too_large()
    return await backup.restore(db, user, file.file)
