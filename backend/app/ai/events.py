"""실행별 진행 사건을 프로세스 메모리에 모아 SSE로 흘려보낸다.

끝난 실행의 사건은 keep_seconds 동안만 다시 받을 수 있다.
sink를 주면 사건을 DB(run_events)에도 남긴다. 서버가 여러 대일 때 실행을 갖지 않은 서버는
subscribe_stored로 DB의 사건을 읽어 같은 스트림을 보낸다.
"""
import asyncio
import logging
import time
from collections.abc import AsyncIterator, Awaitable, Callable
from dataclasses import dataclass, field

logger = logging.getLogger(__name__)

KEEP_SECONDS = 600
WAIT_SECONDS = 1.0
STORE_BATCH_SECONDS = 0.25


@dataclass
class _Run:
    events: list[dict] = field(default_factory=list)
    # 새 사건이 오면 set하고 새 Event로 바꾼다. 기다리는 쪽은 바꾸기 전 것을 기다린다.
    changed: asyncio.Event = field(default_factory=asyncio.Event)
    closed_at: float | None = None


class RunEvents:
    def __init__(self, keep_seconds: float = KEEP_SECONDS, sink: Callable[[list[tuple[str, dict]]], Awaitable[None]] | None = None):
        self.keep_seconds = keep_seconds
        self._runs: dict[str, _Run] = {}
        self.sink = sink
        self._pending: list[tuple[str, dict]] = []
        self._flusher: asyncio.Task | None = None

    def knows(self, run_id: str) -> bool:
        return run_id in self._runs

    def _store(self, run_id: str, event: dict) -> None:
        """사건을 모아 두었다가 STORE_BATCH_SECONDS마다 한 번에 DB에 쓴다(글자 조각마다 쓰지 않게)."""
        if self.sink is None:
            return
        self._pending.append((run_id, event))
        if self._flusher is None or self._flusher.done():
            try:
                self._flusher = asyncio.get_running_loop().create_task(self._flush())
            except RuntimeError:
                self._pending.clear()

    async def _flush(self) -> None:
        await asyncio.sleep(STORE_BATCH_SECONDS)
        while self._pending:
            batch, self._pending = self._pending, []
            # 잠깐 끊긴 DB 연결로 사건이 빠지지 않게 몇 번 다시 쓴다.
            for attempt in range(3):
                try:
                    await self.sink(batch)
                    break
                except Exception:
                    if attempt == 2:
                        logger.warning("Could not store run events", exc_info=True)
                    else:
                        await asyncio.sleep(0.2 * (attempt + 1))

    async def drain(self) -> None:
        """남은 사건을 바로 쓴다(서버를 끌 때)."""
        if self._flusher is not None and not self._flusher.done():
            await self._flusher

    def _expire(self) -> None:
        now = time.monotonic()
        expired = [
            run_id
            for run_id, run in self._runs.items()
            if run.closed_at is not None and now - run.closed_at >= self.keep_seconds
        ]
        for run_id in expired:
            del self._runs[run_id]

    def _wake(self, run: _Run) -> None:
        run.changed.set()
        run.changed = asyncio.Event()

    def publish(self, run_id: str, kind: str, content: str) -> int:
        self._expire()
        run = self._runs.setdefault(run_id, _Run())
        seq = len(run.events) + 1
        event = {"seq": seq, "kind": kind, "content": content}
        run.events.append(event)
        self._wake(run)
        self._store(run_id, event)
        return seq

    def close(self, run_id: str) -> None:
        run = self._runs.setdefault(run_id, _Run())
        run.closed_at = time.monotonic()
        self._wake(run)

    async def subscribe(
        self, run_id: str, after: int = 0, ping_seconds: float | None = None
    ) -> AsyncIterator[dict | None]:
        """after 다음 사건부터 낸다. 실행이 닫히고 남은 사건을 다 내면 끝난다. 모르는 실행이면 바로 끝난다.

        ping_seconds를 주면 그동안 사건이 없을 때 None을 낸다(연결 유지용).
        """
        self._expire()
        seq = after
        idle = 0.0
        wait = min(WAIT_SECONDS, ping_seconds) if ping_seconds else WAIT_SECONDS
        while True:
            run = self._runs.get(run_id)
            if run is None:
                return
            waiting = run.changed
            for event in run.events[seq:]:
                seq = event["seq"]
                idle = 0.0
                yield event
            if run.closed_at is not None and seq >= len(run.events):
                return
            try:
                await asyncio.wait_for(waiting.wait(), wait)
            except TimeoutError:
                idle += wait
                if ping_seconds and idle >= ping_seconds:
                    idle = 0.0
                    yield None


STORED_POLL_SECONDS = 0.5
# 실행이 끝난 뒤 아직 DB에 닿지 않은 사건을 기다리는 시간
STORED_GAP_SECONDS = 3.0
STORED_GRACE_SECONDS = 2.0


async def store_events(batch: list[tuple[str, dict]]) -> None:
    """RunEvents의 sink: 모인 사건을 run_events에 남긴다(하루 뒤 자동 삭제)."""
    from datetime import datetime, timezone

    from bson import ObjectId

    from app.db import get_db

    now = datetime.now(timezone.utc)
    await get_db().run_events.insert_many(
        [{"run_id": ObjectId(run_id), **event, "created_at": now} for run_id, event in batch], ordered=True
    )


async def subscribe_stored(
    db, run_id, after: int = 0, ping_seconds: float | None = None, poll: float = STORED_POLL_SECONDS,
    grace: float = STORED_GRACE_SECONDS, gap_seconds: float = STORED_GAP_SECONDS,
) -> AsyncIterator[dict | None]:
    """다른 서버에서 도는 실행의 사건을 DB에서 읽어 낸다. 실행이 끝나고 남은 사건을 다 내면 끝난다.

    사건은 순서대로만 낸다(seq가 이어지지 않으면 잠시 기다린다). 실행이 끝난 뒤 grace가 지나도 빠진 번호는 건너뛴다.
    """
    seq = after
    idle = 0.0
    finished_for = 0.0
    gap_for = 0.0
    while True:
        rows = await db.run_events.find({"run_id": run_id, "seq": {"$gt": seq}}).sort("seq", 1).to_list(500)
        sent = False
        for row in rows:
            # 빠진 번호는 실행 중이어도 gap_seconds 넘게 기다리지 않는다(저장에 실패한 사건).
            if row["seq"] != seq + 1 and finished_for < grace and gap_for < gap_seconds:
                break
            seq = row["seq"]
            sent = True
            yield {"seq": row["seq"], "kind": row["kind"], "content": row["content"]}
        if sent:
            idle = 0.0
            gap_for = 0.0
            continue
        if rows:
            gap_for += poll
        run = await db.ai_runs.find_one({"_id": run_id}, {"status": 1})
        if run is None:
            return
        if run.get("status") != "running":
            if finished_for >= grace and not rows:
                return
            finished_for += poll
        await asyncio.sleep(poll)
        idle += poll
        if ping_seconds and idle >= ping_seconds:
            idle = 0.0
            yield None
