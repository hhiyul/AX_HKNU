"""init_db.py의 예전 문서 보정(migrate) 테스트."""
import os
from datetime import datetime, timezone

import pytest
from bson import ObjectId
from pymongo import MongoClient
from pymongo.errors import WriteError

import init_db


async def test_ai_runs_rules(db):
    now = datetime.now(timezone.utc)
    run = {"user_id": ObjectId(), "project_id": ObjectId(), "created_at": now, "updated_at": now}
    with pytest.raises(WriteError):
        await db.ai_runs.insert_one({**run, "status": "queued"})
    await db.ai_runs.insert_one({**run, "status": "running", "user_message_id": None})
