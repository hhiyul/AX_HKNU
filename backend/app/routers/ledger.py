"""정산 수입·지출 내역 API. 제품의 제작원가·판매가는 제품 정보(/products)에 있다."""
from fastapi import APIRouter, Depends, Query

from app.deps import Once, Workspace
from app.schemas import ledger as schema
from app.schemas.common import to_api
from app.services import ledger, stock

router = APIRouter(prefix="/projects/{project_id}/ledger", tags=["ledger"])


@router.get("", response_model=schema.LedgerOut)
async def list_entries(status: str = Query("active", pattern="^(active|trash)$"), ws: Workspace = Depends()):
    """내역은 날짜가 늦은 것부터. income·expense는 휴지통에 없는 내역의 합계다."""
    result = await ledger.list_entries(ws.db, ws.project_id, status)
    # 미입금 합계는 판매 기록 전체를 읽으므로 휴지통 목록에서는 계산하지 않는다.
    unpaid = await stock.unpaid_total(ws.db, ws.project_id) if status == "active" else 0
    return to_api({**result, "unpaid": unpaid})


@router.post("", response_model=schema.EntryOut, status_code=201)
async def create_entry(body: schema.EntryCreate, once: Once = Depends(), ws: Workspace = Depends()):
    return to_api(await once.run(lambda: ledger.create_entry(ws.db, ws.user_id, ws.project, body)))


@router.patch("/{entry_id}", response_model=schema.EntryOut)
async def update_entry(entry_id: str, body: schema.EntryUpdate, ws: Workspace = Depends()):
    # null은 "바꾸지 않음"으로 본다.
    # contact_id만 null로 연결을 풀 수 있다.
    changes = {key: value for key, value in body.model_dump(exclude_unset=True, exclude={"revision"}).items()
               if value is not None or key == "contact_id"}
    return to_api(await ledger.update_entry(ws.db, ws.user_id, ws.project, entry_id, changes, body.revision))


@router.delete("/{entry_id}", status_code=204)
async def trash_entry(entry_id: str, ws: Workspace = Depends()):
    await ledger.set_trashed(ws.db, ws.project_id, entry_id, True)


@router.post("/{entry_id}/restore", response_model=schema.EntryOut)
async def restore_entry(entry_id: str, ws: Workspace = Depends()):
    return to_api(await ledger.set_trashed(ws.db, ws.project_id, entry_id, False))
