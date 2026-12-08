import asyncio
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.ai.runtime import get_runtime
from app.config import get_settings
from app.db import close_db, get_db
from app.errors import register_error_handlers
import init_db
from app.routers import (
    assets, auth, brands, conversations, docs, home, jobs, ledger, openai_test, profile, projects, runs, tasks, workspace,
)
from app.services import ai_runs
from app.routers import ai_sources
from app.routers import catalog
from app.routers import sns, stock
from app.routers import ui_meta
from app.routers import ai_suggest, backup


logger = logging.getLogger(__name__)


async def reap_stale_runs() -> None:
    """멈춘 AI 실행(서버가 꺼지며 남은 것)을 정리한다. DB에 닿지 않아도 서버는 뜬다."""
    if not get_settings().mongo_details:
        return
    try:
        await ai_runs.reap_stale(get_db())
    except Exception:
        logger.exception("Could not reap stale AI runs at startup")


async def stop_running_runs(timeout: float = 5) -> None:
    """서버를 끌 때 이 서버에서 도는 AI 실행을 중지해, 부분 답변을 남기고 프로젝트 잠금을 풀게 한다."""
    tasks = list(get_runtime().tasks.values())
    for task in tasks:
        task.cancel()
    if tasks:
        await asyncio.wait(tasks, timeout=timeout)
    await get_runtime().events.drain()


async def ensure_indexes() -> None:
    """중복을 막는 인덱스(같은 할 일 후보는 일정 하나, 문서 항목은 하나)는 init_db를 안 돌려도 시작할 때 만든다."""
    if not get_settings().mongo_details:
        return
    try:
        db = get_db()
        for name in ("tasks", "doc_sections", "structured_docs", "products", "contacts", "task_registrations", "stock_records", "sns_posts", "ui_meta", "ai_suggestions", "run_events"):
            for keys, options in init_db.INDEXES[name]:
                await db[name].create_index(keys, **options)
    except Exception:
        logger.exception("Could not create indexes at startup")


@asynccontextmanager
async def lifespan(_: FastAPI):
    # 다른 서버의 살아 있는 실행은 건드리지 않는다(60초 넘게 멈춘 것만).
    await reap_stale_runs()
    await ensure_indexes()
    yield
    await stop_running_runs()
    await close_db()


app = FastAPI(lifespan=lifespan)
app.include_router(ai_sources.router)
app.include_router(catalog.router)
app.include_router(catalog.account_router)
app.include_router(stock.router)
app.include_router(sns.router)
register_error_handlers(app)
app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(brands.router)
app.include_router(projects.router)
for workspace_router in workspace.routers:
    app.include_router(workspace_router)
app.include_router(assets.router)
app.include_router(jobs.router)
app.include_router(runs.router)
app.include_router(conversations.router)
app.include_router(docs.template_router)
app.include_router(docs.router)
app.include_router(tasks.router)
app.include_router(ledger.router)
app.include_router(home.router)
app.include_router(home.task_router)
app.include_router(openai_test.router)
app.include_router(ui_meta.router)
app.include_router(ai_suggest.router)
app.include_router(backup.router)

#연결테스트 코드
#localhost/api/ 프론트 nginx > 백엔드  | localhost:8000/docs swagger | localhost:8000/hello/hknu 백엔드 직접 | localhost 프론트

@app.get("/")
async def root():
    return {"message": "Hello World"}


@app.get("/hello/{name}")
async def say_hello(name: str):
    return {"message": f"Hello {name}"}



