"""MongoDB 컬렉션·검증 규칙·인덱스 생성 스크립트.

설계가 바뀌면 아래 COLLECTIONS, INDEXES만 고치고 다시 실행하면 된다.
    docker compose run --rm --build backend python init_db.py 으로 db 테이블 생성인데 이미 있어서 굳이 안해도됨

- 문서는 건드리지 않고 규칙과 인덱스만 맞춘다.
- 여기 없는 필드도 저장할 수 있다. 정의한 필드의 타입과 필수 여부만 검사한다.
- 인덱스는 추가만 한다. 여기서 지운 인덱스는 Atlas에서 직접 지워야 한다.
- 컬렉션도 지우지 않는다. 더는 쓰지 않는 item_versions, scenarios, proposals, cost_sheets(비워 둠)는 Atlas에서 직접 지운다.
"""
import os
import sys
from datetime import datetime, timezone

from pymongo import ASCENDING, DESCENDING, MongoClient

DEFAULT_DB_NAME = "ax_platform"

STRING_LIST = {"bsonType": "array", "items": {"bsonType": "string"}}
TIMESTAMPS = {"created_at": "date", "updated_at": "date"}
# 프로젝트에 딸린 자료가 공통으로 갖는 필드
OWNED = {"user_id": "objectId", "project_id": "objectId"}
# 예전 상품기획 6개 항목. 지금은 제품(products)이 상품기획을 맡고, migrate가 쓴 내용을 참고 기록으로 옮긴다.
OLD_PLAN_LABELS = {"ck_01": "상품선정", "ck_02": "고객선정", "ck_03": "구매가치결정",
                   "ck_04": "상품구성결정", "ck_05": "가격결정", "ck_06": "제작가능성"}
# AI 작업 종류. product_plan: 제품 하나의 기획(input.product_id)을 다루는 작업
JOB_TYPES = ["product_plan"]


def enum(*values):
    return {"bsonType": "string", "enum": list(values)}


def build_schema(required, optional):
    properties = {}
    for name, rule in required.items():
        properties[name] = rule if isinstance(rule, dict) else {"bsonType": rule}
    # 선택 필드는 null도 허용
    for name, types in optional.items():
        properties[name] = {"bsonType": [*types, "null"]}
    return {"bsonType": "object", "required": list(required), "properties": properties}


COLLECTIONS = {
    "users": build_schema(
        required={
            "email": "string",
            "creator_name": "string",
            **TIMESTAMPS,
        },
        # 구글로만 가입한 계정은 password_hash가 없다. google_sub는 구글 계정 고유 번호.
        # photo_*: 프로필 사진(PUT /profile/photo). 파일은 업로드 저장소에 photo_id 이름으로 둔다.
        optional={"password_hash": ["string"], "google_sub": ["string"],
                  "photo_id": ["objectId"], "photo_mime": ["string"], "photo_url": ["string"],
                  # 시작하기에서 고른 창작 분야·활동 단계·처음 할 일
                  "onboarding": ["object"]},
    ),
    "brands": build_schema(
        required={
            "user_id": "objectId",
            "brand_type": enum("new", "existing"),
            "keywords": STRING_LIST,
            "colors": STRING_LIST,
            "status": enum("draft", "completed"),
            **TIMESTAMPS,
        },
        optional={
            "name": ["string"],
            "description": ["string"],
            "target_customer": ["string"],
            "logo_asset_id": ["objectId"],
            # 선택 정보: 차별점·제작 가치, 말투, 표현 예시, 피할 표현, SNS·웹사이트·문의 연락처
            "value": ["string"],
            # 작가 활동명과 주요 제품·작업 분야
            "artist_name": ["string"],
            "categories": ["array"],
            "tones": ["array"],
            "expression_example": ["string"],
            "avoid_expressions": ["string"],
            "sns_url": ["string"],
            "website": ["string"],
            "contact": ["string"],
        },
    ),
    "projects": build_schema(
        required={
            "user_id": "objectId",
            "name": "string",
            "current_step": "string",
            "revision": "int",
            **TIMESTAMPS,
        },
        optional={
            # 브랜드 없이도 프로젝트를 만들 수 있다.
            "brand_id": ["objectId"],
            "description": ["string"],
            # AI 채팅 설정과 메시지 수. 채팅은 프로젝트당 하나라 따로 컬렉션을 두지 않는다.
            # 진행 단계(planning, prototype, ready, selling), 메모장, AI가 채우는 다음 할 일
            "stage": ["string"],
            # 목적(여러 개)·목표·목표일(YYYY-MM-DD)
            "purposes": ["array"],
            "goal": ["string"],
            "target_date": ["string"],
            # 필요한 결과물(상세페이지·SNS 글…)
            "deliverables": ["array"],
            # 브랜드 공통 작업 공간(브랜드마다 하나)
            "common": ["bool"],
            "note": ["string"],
            "next_action": ["string"],
            # 보관함·휴지통에 들어간 시각. 둘 다 없으면 진행 중이다.
            "archived_at": ["date"],
            "deleted_at": ["date"],
            # 최근 작업 20건
            "recent": ["array"],
            "search_enabled": ["bool"],
            "file_refs": ["array"],
            "chip_refs": ["array"],
            "message_count": ["int"],
            # 진행 중인 AI 채팅 실행과 압축한 예전 대화 {text, covered_ids, revision}
            "active_run": ["objectId"],
            "chat_capsule": ["object"],
            # 대화별 압축 요약 {conversation_id: {text, covered_ids, revision}}
            "chat_capsules": ["object"],
        },
    ),
    "assets": build_schema(
        required={
            "user_id": "objectId",
            "asset_type": enum("logo", "banner", "product_image", "document"),
            "source": enum("upload", "ai"),
            "file_url": "string",
            "file_name": "string",
            "mime_type": "string",
            **TIMESTAMPS,
        },
        optional={
            # 브랜드와 프로젝트 중 하나에는 속한다.
            "brand_id": ["objectId"],
            "project_id": ["objectId"],
            "ai_job_id": ["objectId"],
        },
    ),
    # 프로젝트에 저장하는 글. kind로 구분한다: record(AI와 함께 정리한 내용), document(산출물).
    # 종류마다 내용이 조금씩 달라 공통 필드만 검사한다. 나머지 규칙은 services/items.py에 있다.
    "items": build_schema(
        required={
            **OWNED,
            "kind": enum("record", "document"),
            "key": "string",
            "revision": "int",
            **TIMESTAMPS,
        },
        optional={
            "title": ["string"],
            "content": ["string"],
            # 이 글을 저장한 AI 답변
            "message_id": ["objectId"],
            # 산출물 편집기의 임시 저장
            "draft": ["object"],
            # AI가 만든 산출물의 출처 목록
            "sources": ["array"],
        },
    ),
    "messages": build_schema(
        required={
            **OWNED,
            "ordinal": "int",
            "role": enum("USER", "ASSISTANT"),
            "content": "string",
            "asset_ids": "array",
            "completion": enum("COMPLETE", "PARTIAL", "UNKNOWN"),
            "created_at": "date",
        },
        # doc은 AI가 만든 문서 초안, record_key와 doc_key는 이 답변에서 저장한 글
        # source_ids는 AI 답변이 읽은 참고 파일
        optional={"doc": ["object"], "record_key": ["string"], "doc_key": ["string"], "source_ids": ["array"], "record_draft": ["object"],
                  # 항목별 AI·할 일 제안: 목적, 대상 문서·항목, 실행 id, 후보, 할 일 후보
                  "purpose": ["string"], "target_doc_id": ["objectId"], "target_section_id": ["string"],
                  "request_id": ["objectId"], "candidate": ["object"], "proposals": ["array"],
                  # 채팅 대화. 항목별 AI·할 일 제안 메시지는 없음
                  "conversation_id": ["objectId"]},
    ),
    # AI 채팅 대화 목록. 제목이 없으면 첫 질문으로 정한다.
    "conversations": build_schema(
        required={
            **OWNED,
            "message_count": "int",
            "revision": "int",
            **TIMESTAMPS,
        },
        optional={"title": ["string"], "preview": ["string"], "last_message_at": ["date"], "deleted_at": ["date"]},
    ),
    # 정산 수입·지출 내역. 금액은 원 단위 양수
    "ledger_entries": build_schema(
        required={
            **OWNED,
            "type": enum("income", "expense"),
            "title": "string",
            "amount": {"bsonType": ["int", "long"], "minimum": 1},
            # YYYY-MM-DD
            "date": "string",
            "revision": "int",
            **TIMESTAMPS,
        },
        # 증빙 파일, 거래처, 판매 입금이면 판매 기록(stock_records)
        optional={"note": ["string"], "deleted_at": ["date"], "evidence_ids": ["array"], "contact_id": ["objectId"],
                  "sale_id": ["objectId"]},
    ),
    # 중복 요청 방지 기록. 7일 뒤 자동으로 지워진다.
    "requests": build_schema(
        required={
            "user_id": "objectId",
            "key": "string",
            "state": enum("PROCESSING", "APPLIED", "NOT_APPLIED"),
            "created_at": "date",
        },
        optional={"error": ["object"]},
    ),
    # 항목형 전용 문서(펀딩 상세페이지·사업계획서). 항목은 doc_sections에 있다.
    "structured_docs": build_schema(
        required={
            **OWNED,
            "title": "string",
            "template_id": enum("funding", "business_plan"),
            "template_version": "int",
            "revision": "int",
            **TIMESTAMPS,
        },
        # images: 문서에 쓰는 이미지와 편집값 [{asset_id, edit}]. 원본 파일은 바꾸지 않는다.
        optional={"last_section_id": ["string"], "deleted_at": ["date"], "images": ["array"]},
    ),
    # 문서 항목. text는 저장 본문, draft는 임시 입력. reviewed_revision == revision이면 검토 완료.
    "doc_sections": build_schema(
        required={
            **OWNED,
            "doc_id": "objectId",
            "section_id": "string",
            "text": "string",
            "draft_revision": "int",
            "revision": "int",
            "material_ids": "array",
            "updated_at": "date",
        },
        optional={"draft": ["string"], "reviewed_revision": ["int"]},
    ),
    # 할 일(일정). 문서 항목에서 만들었으면 source_*로 원래 항목에 돌아간다.
    "tasks": build_schema(
        required={
            **OWNED,
            "title": "string",
            # YYYY-MM-DD
            "date": "string",
            "done": "bool",
            "revision": "int",
            **TIMESTAMPS,
        },
        optional={
            "note": ["string"],
            "source_doc_id": ["objectId"],
            "source_section_id": ["string"],
            "source_proposal_id": ["objectId"],
            # 채팅에서 AI가 사용자 요청으로 등록한 일정: 실행 id와 실행 안 중복 방지 키
            "source_run_id": ["string"],
            "source_command_key": ["string"],
            # SNS 글에서 연결한 게시할 일
            "source_sns_id": ["objectId"],
            # 반복(none·weekly·monthly)과 같은 반복의 회차를 묶는 id
            "repeat": ["string"],
            "series_id": ["objectId"],
            "deleted_at": ["date"],
        },
    ),
    # AI 채팅 실행 기록. 메시지 하나를 보내면 실행 하나가 생긴다.
    "ai_runs": build_schema(
        required={
            "user_id": "objectId",
            "project_id": "objectId",
            "status": enum("running", "completed", "failed", "stopped", "unknown"),
            **TIMESTAMPS,
        },
        optional={
            # 잠금을 잡은 직후 저장한 사용자 메시지와, 저장했다면 AI 답변
            "user_message_id": ["objectId"],
            "assistant_message_id": ["objectId"],
            "error_code": ["string"],
            "delivery": ["string"],
            "usage": ["object"],
            "finished_at": ["date"],
            # 실행 중 15초마다 갱신. 60초 넘게 멈추면 죽은 실행으로 정리한다.
            "heartbeat_at": ["date"],
            # 실행을 갖지 않은 서버가 받은 중지 요청
            "stop_requested": ["bool"],
        },
    ),
    "ai_jobs": build_schema(
        required={
            "user_id": "objectId",
            # 작업 종류. 상품기획은 제품 단위다.
            "job_type": enum(*JOB_TYPES),
            "input": "object",
            "status": enum("queued", "running", "succeeded", "failed"),
            **TIMESTAMPS,
        },
        optional={
            # 브랜드 없는 프로젝트의 작업도 있다.
            "brand_id": ["objectId"],
            "project_id": ["objectId"],
            "result": ["object"],
            "error_message": ["string"],
            "completed_at": ["date"],
        },
    ),
}

UNIQUE = {"unique": True}

COLLECTIONS.update({
    "products": build_schema({**OWNED, **TIMESTAMPS, "revision": "int", "status": enum("draft", "registered"), "name": "string", "options": "array"},
                             {"deleted_at": ["date"], "quantity_initialized_at": ["date"]}),
    "contacts": build_schema({"user_id": "objectId", **TIMESTAMPS, "revision": "int", "name": "string", "scope": enum("project", "brand")},
                             {"project_id": ["objectId"], "brand_id": ["objectId"], "deleted_at": ["date"]}),
    "task_registrations": build_schema({"user_id": "objectId", "project_id": "objectId", "created_at": "date", "results": "array"}, {}),
    # 등록한 제품의 제작·판매·재고 조정 기록. 고치거나 지우지 않고 반대 기록으로 정정한다.
    "stock_records": build_schema(
        {**OWNED, "product_id": "objectId", "product_name": "string", "type": enum("production", "sale", "adjust"),
         "date": "string", "lines": "array", "created_at": "date"},
        {"note": ["string"], "direction": ["string"], "reason": ["string"], "contact_id": ["objectId"],
         "contact_name": ["string"], "amount": ["int", "long"],
         # 판매 기록의 누적 입금(판매 금액을 넘지 않게 지키는 값). 보이는 입금액은 정산 수입 내역의 합이다.
         "paid_total": ["int", "long"]}),
    # SNS 글. status saved는 본문과 게시 이미지가 있는 저장 완료 글이다.
    "sns_posts": build_schema(
        {**OWNED, **TIMESTAMPS, "revision": "int", "title": "string", "status": enum("draft", "saved"),
         "body": "string", "images": "array", "product_ids": "array"},
        {"purpose": ["string"], "tone": ["string"], "length": ["string"], "request": ["string"], "hashtags": ["string"],
         "conversation_id": ["objectId"], "task_id": ["objectId"], "deleted_at": ["date"]}),
    # 'AI 도움' 수정안 호출 기록(사용량·요청 횟수 제한용). 입력 글과 수정안 본문은 남기지 않는다.
    "ai_suggestions": build_schema(
        {**OWNED, "kind": "string", "status": enum("done", "failed", "demo"), "created_at": "date"},
        {"field": ["string"], "input_chars": ["int"], "output_chars": ["int"], "usage": ["object"], "error": ["string"]}),
})

# 화면에서 만든 자료의 화면 id(ui_cid). 같은 화면 id는 한 번만 저장된다.
UI_CID = ([("user_id", ASCENDING), ("ui_cid", ASCENDING)],
          {"unique": True, "partialFilterExpression": {"ui_cid": {"$type": "string"}}, "name": "user_ui_cid"})
UI_CID_COLLECTIONS = ("brands", "projects", "products", "structured_docs", "sns_posts", "tasks", "ledger_entries",
                      "conversations", "items", "contacts")

INDEXES = {
    "products": [([("project_id", ASCENDING), ("updated_at", DESCENDING)], {})],
    "contacts": [([("user_id", ASCENDING), ("project_id", ASCENDING), ("brand_id", ASCENDING)], {})],
    "task_registrations": [([("project_id", ASCENDING)], {})],
    "stock_records": [([("project_id", ASCENDING), ("product_id", ASCENDING), ("date", DESCENDING)], {}),
                      ([("project_id", ASCENDING), ("type", ASCENDING), ("date", DESCENDING)], {})],
    "sns_posts": [([("project_id", ASCENDING), ("updated_at", DESCENDING)], {})],
    "ui_meta": [([("user_id", ASCENDING), ("coll", ASCENDING), ("key", ASCENDING)], UNIQUE)],
    # HF 화면(front)의 화면 상태(선택·입력 중 초안). 자료는 기존 모음에 화면 id(ui_cid)와 함께 둔다.
    "hf_state": [([("user_id", ASCENDING)], UNIQUE)],
    # AI 실행 진행 사건(서버 여러 대일 때 스트림을 이어 보내는 용도). 하루 뒤 지운다.
    "run_events": [
        ([("run_id", ASCENDING), ("seq", ASCENDING)], {}),
        ([("created_at", ASCENDING)], {"expireAfterSeconds": 24 * 60 * 60}),
    ],
    "ai_suggestions": [
        ([("user_id", ASCENDING), ("created_at", DESCENDING)], {}),
        ([("created_at", ASCENDING)], {"expireAfterSeconds": 90 * 24 * 60 * 60}),
    ],
    "users": [
        ([("email", ASCENDING)], UNIQUE),
        ([("google_sub", ASCENDING)], {"unique": True, "partialFilterExpression": {"google_sub": {"$type": "string"}}}),
    ],
    "brands": [([("user_id", ASCENDING), ("created_at", DESCENDING)], {})],
    "projects": [
        ([("user_id", ASCENDING), ("updated_at", DESCENDING)], {}),
        ([("brand_id", ASCENDING), ("created_at", DESCENDING)], {}),
        ([("chip_refs", ASCENDING)], {}),
        ([("file_refs", ASCENDING)], {}),
        # 브랜드 공통 작업 공간은 브랜드마다 하나
        ([("user_id", ASCENDING), ("brand_id", ASCENDING)], {"unique": True, "partialFilterExpression": {"common": True}, "name": "one_common_per_brand"}),
    ],
    "assets": [
        ([("user_id", ASCENDING), ("created_at", DESCENDING)], {}),
        ([("brand_id", ASCENDING), ("created_at", DESCENDING)], {}),
        ([("project_id", ASCENDING)], {}),
        ([("ai_job_id", ASCENDING)], {}),
    ],
    "structured_docs": [([("project_id", ASCENDING), ("updated_at", DESCENDING)], {}), ([("user_id", ASCENDING), ("updated_at", DESCENDING)], {})],
    "doc_sections": [([("doc_id", ASCENDING), ("section_id", ASCENDING)], UNIQUE), ([("project_id", ASCENDING)], {})],
    "tasks": [
        ([("project_id", ASCENDING), ("date", ASCENDING)], {}),
        ([("user_id", ASCENDING), ("date", ASCENDING)], {}),
        ([("source_doc_id", ASCENDING)], {}),
        # 같은 AI 제안은 일정 하나만
        ([("user_id", ASCENDING), ("source_proposal_id", ASCENDING)],
         {"unique": True, "partialFilterExpression": {"source_proposal_id": {"$type": "objectId"}}}),
        # 같은 실행에서 같은 제목·날짜는 일정 하나만
        ([("user_id", ASCENDING), ("source_command_key", ASCENDING)],
         {"unique": True, "partialFilterExpression": {"source_command_key": {"$type": "string"}}}),
    ],
    "ai_runs": [
        ([("project_id", ASCENDING), ("created_at", DESCENDING)], {}),
        ([("status", ASCENDING), ("heartbeat_at", ASCENDING)], {}),
    ],
    "ai_jobs": [
        ([("user_id", ASCENDING), ("created_at", DESCENDING)], {}),
        ([("brand_id", ASCENDING), ("created_at", DESCENDING)], {}),
        ([("project_id", ASCENDING)], {}),
    ],
    "items": [
        ([("project_id", ASCENDING), ("kind", ASCENDING), ("key", ASCENDING)], UNIQUE),
        ([("project_id", ASCENDING), ("kind", ASCENDING), ("updated_at", DESCENDING)], {}),
    ],
    "messages": [
        ([("project_id", ASCENDING), ("ordinal", ASCENDING)], {}),
        ([("conversation_id", ASCENDING), ("ordinal", ASCENDING)], {}),
    ],
    "conversations": [([("project_id", ASCENDING), ("last_message_at", DESCENDING)], {})],
    "ledger_entries": [([("project_id", ASCENDING), ("date", DESCENDING)], {}), ([("sale_id", ASCENDING)], {})],
    "requests": [
        ([("user_id", ASCENDING), ("key", ASCENDING)], UNIQUE),
        ([("created_at", ASCENDING)], {"expireAfterSeconds": 7 * 24 * 60 * 60}),
    ],
}
for _name in UI_CID_COLLECTIONS:
    INDEXES.setdefault(_name, []).append(UI_CID)


def migrate(db):
    """예전 문서를 새 구조에 맞춘다. 여러 번 실행해도 결과가 같다."""
    owners = {brand["_id"]: brand["user_id"] for brand in db.brands.find({}, {"user_id": 1})}
    moved = 0
    for name in ("projects", "assets"):
        for document in db[name].find({"user_id": {"$exists": False}}, {"brand_id": 1}):
            owner = owners.get(document.get("brand_id"))
            if owner is not None:
                moved += db[name].update_one({"_id": document["_id"]}, {"$set": {"user_id": owner}}).modified_count
    moved += db.projects.update_many({"revision": {"$exists": False}}, {"$set": {"revision": 1}}).modified_count
    # 이름 없이 저장된 예전 프로젝트
    moved += db.projects.update_many({"name": None}, {"$set": {"name": "이름 없는 프로젝트"}}).modified_count
    if "items" in db.list_collection_names():
        # 초안·확정으로 나뉘어 있던 글은 지금 보이던 내용(초안이 있으면 초안) 하나로 합친다.
        for document in db["items"].find({"content": {"$exists": False}}):
            part = document.get("draft") or document.get("decided") or {}
            changes = {"content": part.get("content") or "", "amount": part.get("amount"), "draft": None}
            moved += db["items"].update_one({"_id": document["_id"]}, {"$set": changes}).modified_count
        moved += move_plan_to_records(db)
    if "cost_sheets" in db.list_collection_names():
        # 원가 계산(경제성)은 제품의 제작원가·판매가로 대신한다.
        moved += db.cost_sheets.delete_many({}).deleted_count
    moved += db.projects.update_many({"plan_filled": {"$exists": True}}, {"$unset": {"plan_filled": ""}}).modified_count
    return moved


def move_plan_to_records(db):
    """예전 상품기획 6개 항목 중 쓴 것을 참고 기록("상품기획 · 항목명")으로 옮기고 기획 항목은 지운다."""
    moved = 0
    for plan in db["items"].find({"kind": "plan"}):
        content = (plan.get("content") or "").strip()
        if content:
            if plan.get("amount") is not None:
                content += f"\n\n판매가격: {plan['amount']:,}원"
            label = OLD_PLAN_LABELS.get(plan.get("key"), plan.get("key"))
            now = datetime.now(timezone.utc)
            record = {
                "user_id": plan["user_id"], "project_id": plan["project_id"], "kind": "record",
                # 같은 기획 항목에서 옮긴 기록은 key가 같아 다시 실행해도 하나만 생긴다.
                "key": f"plan-{plan['key']}", "title": f"상품기획 · {label}", "content": content,
                "message_id": None, "revision": 1, "created_at": plan.get("created_at") or now, "updated_at": now,
            }
            db["items"].update_one(
                {"project_id": plan["project_id"], "kind": "record", "key": record["key"]},
                {"$setOnInsert": record}, upsert=True,
            )
        moved += db["items"].delete_one({"_id": plan["_id"]}).deleted_count
    return moved


def apply_collection(db, name, schema):
    # moderate: 이미 규칙에 안 맞는 기존 문서는 수정할 때 검사를 건너뜀
    options = {"validator": {"$jsonSchema": schema}, "validationLevel": "moderate"}
    if name in db.list_collection_names():
        db.command("collMod", name, **options)
        return "규칙 갱신"
    db.create_collection(name, **options)
    return "생성"


def main():
    uri = os.environ.get("MONGO_DETAILS")
    if not uri:
        sys.exit("MONGO_DETAILS가 비어 있습니다. .env에 Atlas 연결 문자열을 넣으세요.")

    with MongoClient(uri, serverSelectionTimeoutMS=10000) as client:
        db = client.get_default_database(default=DEFAULT_DB_NAME)
        print(f"DB: {db.name}")
        # 규칙을 바꾸기 전에 옮겨야 예전 문서도 새 규칙을 통과한다.
        print(f"  예전 문서 {migrate(db)}건 보정")
        for name, schema in COLLECTIONS.items():
            result = apply_collection(db, name, schema)
            for keys, options in INDEXES.get(name, []):
                db[name].create_index(keys, **options)
            print(f"  {name}: {result}, 인덱스 {len(INDEXES.get(name, []))}개")
        # 규칙 없이 인덱스만 있는 모음(run_events)
        for name in INDEXES.keys() - COLLECTIONS.keys():
            for keys, options in INDEXES[name]:
                db[name].create_index(keys, **options)
            print(f"  {name}: 인덱스 {len(INDEXES[name])}개")


if __name__ == "__main__":
    main()
