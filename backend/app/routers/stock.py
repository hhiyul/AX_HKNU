"""제품 제작·판매·재고 조정 기록과 판매 입금 API."""
from fastapi import APIRouter, Depends, Query

from app.deps import Once, Workspace
from app.schemas import stock as schema
from app.schemas.common import to_api
from app.services import stock

router = APIRouter(prefix="/projects/{project_id}", tags=["stock"])


@router.post("/products/{product_id}/records", status_code=201)
async def create_record(product_id: str, body: schema.StockRecordCreate, once: Once = Depends(), ws: Workspace = Depends()):
    """기록과 바뀐 제품을 돌려준다. 재고보다 많이 줄이면 422, 그 사이 제품이 바뀌었으면 409 STOCK_CHANGED."""
    return to_api(await once.run(lambda: stock.create_record(ws.db, ws.project, ws.user_id, product_id, body)))


@router.get("/stock-records")
async def list_records(
    product_id: str | None = None,
    type: str | None = Query(None, pattern="^(production|sale|adjust)$"),
    ws: Workspace = Depends(),
):
    """날짜가 늦은 것부터. 판매 기록에는 입금액(paid_amount)과 미입금액(unpaid_amount)이 붙는다."""
    return to_api(await stock.list_records(ws.db, ws.project_id, product_id, type))


@router.get("/sales")
async def list_sales(status: str = Query("all", pattern="^(all|unpaid)$"), ws: Workspace = Depends()):
    """판매 기록과 전체 미입금액(unpaid)."""
    return to_api(await stock.list_sales(ws.db, ws.project_id, status == "unpaid"))


@router.post("/sales/{record_id}/payments", status_code=201)
async def add_payment(record_id: str, body: schema.PaymentCreate, once: Once = Depends(), ws: Workspace = Depends()):
    """입금을 정산 수입 내역으로 남기고 바뀐 판매 기록을 돌려준다. 미입금액보다 많으면 422."""
    return to_api(await once.run(lambda: stock.add_payment(ws.db, ws.project_id, ws.user_id, record_id, body)))
