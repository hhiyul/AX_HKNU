"""HF 화면 항목(fields: 화면 라벨 → 문자열)과 기존 자료(brands·projects·products…) 사이의 변환.

- 화면에서 만든 자료는 화면 값 전체를 ui에, 화면 id를 ui_cid에 함께 둔다(다시 열 때 화면 그대로).
- 예전 화면·AI가 만든 자료(ui 없음)는 기존 필드에서 화면 값을 만들어 보여준다.
"""
import datetime as dt
import json
import re

from bson import ObjectId

from app.services import templates

FUNDING = "펀딩 상세페이지"
PROJECT_PLAN = "프로젝트 사업계획서"
BRAND_PLAN = "브랜드 사업계획서"
SNS = "SNS 글"


def label_key(text: str) -> str:
    return re.sub(r"\s*\((필수|선택)\)|[＊*]|\s+", "", text or "").strip()


def value_of(fields: dict, *names: str) -> str:
    """화면 valueOf와 같다: 띄어쓰기·(필수) 표시가 달라도 같은 라벨로 찾는다."""
    for name in names:
        for key in (label_key(name), name):
            if key in fields:
                return str(fields[key] or "")
        for key in fields:
            if label_key(key) == label_key(name):
                return str(fields[key] or "")
    return ""


def fid(doc: dict) -> str:
    """화면 id: 화면이 만든 자료는 그 id, 예전 자료는 Mongo id."""
    return doc.get("ui_cid") or str(doc["_id"])


def by_fid(user_id: ObjectId, cid: str) -> dict:
    if ObjectId.is_valid(cid):
        return {"user_id": user_id, "$or": [{"ui_cid": cid}, {"_id": ObjectId(cid)}]}
    return {"user_id": user_id, "ui_cid": cid}


def iso(value) -> str:
    if isinstance(value, dt.datetime):
        return value.replace(tzinfo=dt.timezone.utc).isoformat() if value.tzinfo is None else value.isoformat()
    return str(value or "")


def day(value: str) -> str | None:
    try:
        return dt.date.fromisoformat((value or "")[:10]).isoformat()
    except ValueError:
        return None


def number(value, default: int | None = None) -> int | None:
    try:
        return int(float(str(value).replace(",", "").strip()))
    except (TypeError, ValueError):
        return default


def split_list(value: str) -> list[str]:
    return [x.strip() for x in re.split(r"[,，]", value or "") if x.strip()]


def short(value: str, limit: int = 2000) -> str:
    return (value or "").strip()[:limit]


# ── 브랜드 ──
def brand_columns(name: str, author: str, fields: dict) -> dict:
    colors = []
    try:
        colors = [c for c in json.loads(fields.get("brandColors") or "[]") if isinstance(c, str)]
    except (ValueError, TypeError):
        colors = []
    return {
        "name": short(name, 100) or None,
        "artist_name": short(author, 100) or None,
        "description": short(value_of(fields, "한 줄 소개")) or None,
        "target_customer": short(value_of(fields, "주요 고객", "주요고객")) or None,
        "value": short(value_of(fields, "작업 이야기·제작 가치", "브랜드이야기")) or None,
        "categories": split_list(value_of(fields, "작업 분야")),
        "tones": split_list(value_of(fields, "브랜드 말투", "브랜드말투")),
        "expression_example": short(value_of(fields, "표현 예시")) or None,
        "avoid_expressions": short(value_of(fields, "피할 표현")) or None,
        "sns_url": short(value_of(fields, "SNS 주소"), 300) or None,
        "website": short(value_of(fields, "웹사이트"), 300) or None,
        "contact": short(value_of(fields, "문의 연락처"), 300) or None,
        "colors": colors[:10],
    }


def brand_fields(brand: dict) -> dict:
    if brand.get("ui"):
        return brand["ui"]
    fields = {
        "브랜드명": brand.get("name") or "",
        "작가명": brand.get("artist_name") or "",
        "한줄소개": brand.get("description") or "",
        "주요고객": brand.get("target_customer") or "",
        "작업이야기·제작가치": brand.get("value") or "",
        "작업분야": ", ".join(brand.get("categories") or []),
        "브랜드말투": ", ".join(brand.get("tones") or []),
        "표현예시": brand.get("expression_example") or "",
        "피할표현": brand.get("avoid_expressions") or "",
        "SNS주소": brand.get("sns_url") or "",
        "웹사이트": brand.get("website") or "",
        "문의연락처": brand.get("contact") or "",
    }
    if brand.get("colors"):
        fields["brandColors"] = json.dumps(brand["colors"], ensure_ascii=False)
    return {k: v for k, v in fields.items() if v}


# ── 프로젝트 ──
def project_columns(name: str, fields: dict) -> dict:
    return {
        "name": short(name, 200),
        "goal": short(value_of(fields, "목표")) or None,
        "description": short(value_of(fields, "소개", "설명", "프로젝트 설명")) or None,
        "target_date": day(value_of(fields, "목표일")),
        "purposes": split_list(value_of(fields, "목적")),
    }


def project_fields(project: dict) -> dict:
    if project.get("ui"):
        return project["ui"]
    fields = {"프로젝트명": project.get("name") or "", "목표": project.get("goal") or "",
              "소개": project.get("description") or "", "목표일": project.get("target_date") or "",
              "목적": ", ".join(project.get("purposes") or [])}
    return {k: v for k, v in fields.items() if v}


# ── 제품 ──
def product_options(fields: dict, old_options: list[dict], locked: bool) -> list[dict]:
    """화면의 컬러×크기 조합을 기존 옵션 목록으로. 등록 후에는 기존 옵션의 기초 수량을 바꾸지 않는다."""
    colors, sizes = split_list(fields.get("컬러", "")), split_list(fields.get("크기", ""))
    base_price, base_cost = number(value_of(fields, "기본 판매가")), number(value_of(fields, "제작 원가"))
    combos = [(c, s) for c in colors for s in sizes]
    if not combos:
        combos = [("", "")]
        initial = [number(fields.get("initialStock"), 0)]
    else:
        initial = [number(fields.get(f"수량:{c} / {s}"), 0) for c, s in combos]
        # 옵션별 수량을 넣지 않았으면 현재 재고를 첫 옵션에 둔다.
        if not any(initial):
            initial[0] = number(fields.get("initialStock"), 0)
    options = []
    for i, ((color, size), quantity) in enumerate(zip(combos, initial)):
        name = f"{color} / {size}" if color or size else "기본"
        old = old_options[i] if i < len(old_options) else {}
        option = {
            "name": name, "color": color or "기본", "size": size or "기본",
            "sale_price": number(fields.get(f"판매가:{name}"), base_price),
            "cost": number(fields.get(f"원가:{name}"), base_cost),
            "initial_quantity": quantity, "produced_quantity": 0, "sold_quantity": 0,
            "replenishment_threshold": old.get("replenishment_threshold") or 0,
            "recorded_produced": old.get("recorded_produced") or 0,
            "recorded_sold": old.get("recorded_sold") or 0,
            "adjusted_quantity": old.get("adjusted_quantity") or 0,
        }
        if locked and i < len(old_options):
            for key in ("initial_quantity", "produced_quantity", "sold_quantity"):
                option[key] = old.get(key) or 0
        option["inventory"] = inventory_of(option)
        options.append(option)
    # 등록 후 옵션은 뒤에만 덧붙는다(기록이 옵션 순서를 가리킨다).
    if locked and len(old_options) > len(options):
        options += old_options[len(options):]
    return options


def inventory_of(option: dict) -> int:
    return ((option.get("initial_quantity") or 0) + (option.get("produced_quantity") or 0) - (option.get("sold_quantity") or 0)
            + (option.get("recorded_produced") or 0) - (option.get("recorded_sold") or 0) + (option.get("adjusted_quantity") or 0))


def product_columns(name: str, fields: dict) -> dict:
    return {
        "name": short(name, 200),
        "intent": short(value_of(fields, "제작 의도")),
        "material": short(value_of(fields, "소재")),
        "process": short(value_of(fields, "제작 과정")),
        "sale_price": number(value_of(fields, "기본 판매가")),
        "cost": number(value_of(fields, "제작 원가")),
        "price_estimated": fields.get("가격기준") != "실제 기록",
    }


def counted(product: dict) -> dict:
    """화면 수량 값: 기초 재고와 등록 후 제작·판매·조정 누적."""
    options = product.get("options") or []
    total = lambda key: sum(o.get(key) or 0 for o in options)  # noqa: E731
    return {
        "initialStock": str(total("initial_quantity") + total("produced_quantity") - total("sold_quantity")),
        "produced": str(total("recorded_produced")),
        "sold": str(total("recorded_sold")),
        "adjustment": str(total("adjusted_quantity")),
    }


HISTORY_MODE = {"production": "produced", "sale": "sold", "adjust": "adjustment"}


def history_of(records: list[dict]) -> str:
    rows = []
    for r in records:
        quantity = sum(line.get("quantity") or 0 for line in r.get("lines") or [])
        if r["type"] == "adjust" and r.get("direction") == "decrease":
            quantity = -quantity
        rows.append({"mode": HISTORY_MODE[r["type"]], "amount": quantity, "date": iso(r.get("created_at")) or r.get("date")})
    return json.dumps(rows, ensure_ascii=False)


def product_fields(product: dict, records: list[dict]) -> dict:
    if product.get("ui"):
        fields = dict(product["ui"])
    else:
        options = product.get("options") or []
        fields = {
            "제품명": product.get("name") or "", "제작의도": product.get("intent") or "",
            "소재": product.get("material") or "", "제작과정": product.get("process") or "",
            "기본판매가": "" if product.get("sale_price") is None else str(product["sale_price"]),
            "제작원가": "" if product.get("cost") is None else str(product["cost"]),
            "가격기준": "예상·예정" if product.get("price_estimated", True) else "실제 기록",
        }
        named = [o for o in options if (o.get("color") or "기본") != "기본" or (o.get("size") or "기본") != "기본"]
        if named:
            fields["컬러"] = ", ".join(dict.fromkeys(o.get("color") or "" for o in named))
            fields["크기"] = ", ".join(dict.fromkeys(o.get("size") or "" for o in named))
            for o in named:
                label = f"{o.get('color') or ''} / {o.get('size') or ''}"
                if o.get("sale_price") is not None:
                    fields[f"판매가:{label}"] = str(o["sale_price"])
                if o.get("cost") is not None:
                    fields[f"원가:{label}"] = str(o["cost"])
                fields[f"수량:{label}"] = str((o.get("initial_quantity") or 0) + (o.get("produced_quantity") or 0)
                                            - (o.get("sold_quantity") or 0))
        if product.get("photo_ids"):
            fields["image"] = f"asset:{product['photo_ids'][0]}"
        fields = {k: v for k, v in fields.items() if v}
    fields.update(counted(product))
    fields["history"] = history_of(records)
    return fields


# ── 문서 ──
def doc_kind(fields: dict) -> str:
    return "sns_posts" if value_of(fields, "양식") == SNS else "structured_docs"


def template_of(fields: dict) -> str:
    return "funding" if "펀딩" in value_of(fields, "양식") else "business_plan"


# 화면 문서 작성 단계의 입력칸 → 서버 문서 항목(F01~F08 펀딩, B01~B08 사업계획서).
# 화면에 짝이 없는 항목(F02 고객과 구매 가치)은 건드리지 않는다.
# 첫 라벨은 '[라벨]' 머리가 없는 예전 글을 받으므로 표가 아닌 입력칸을 둔다.
FUNDING_SECTIONS = {
    "F01": ["제품 한 줄 소개", "작품 소개", "이미지 설명"],
    "F03": ["제작 의도와 배경", "제작 과정"],
    "F04": ["소재·규격", "컬러·구성", "제품의 특징과 사용 장면"],
    "F05": ["리워드명", "리워드 구성품", "할인 방식", "할인율", "제공 수량", "추가 리워드",
            "펀딩 목표금액", "예산 항목", "산출 근거와 확인 내용"],
    "F06": ["제작·배송 조건", "제작·배송 일정"],
    "F07": ["후원자 안내"],
    "F08": ["확인한 위험과 대응"],
}
PLAN_SECTIONS = {
    "B01": ["사업 개요", "사업의 목표"],
    "B02": ["주요 고객", "고객의 필요와 문제"],
    "B03": ["제품 설명", "차별점"],
    "B04": ["시장·기회", "근거 자료·출처·조사 시점"],
    "B05": ["원가·비용 근거", "예상 매출", "예상 비용"],
    "B06": ["판매 채널", "홍보 실행 계획"],
    "B07": ["추진 일정", "단계별 확인 기준"],
    "B08": ["운영 방법·역할", "검증·기록 방법"],
}


# 화면 문서의 입력 표(값은 JSON 배열의 배열). 항목 글에는 '칸 | 칸' 줄로 적고 불러올 때 되돌린다.
# 화면 front/src/documentTables.ts 와 열 순서가 같다.
TABLES = {
    "리워드구성품": ["제품·옵션", "기본 판매가", "포함 수량"],
    "추가리워드": ["리워드명", "구성", "금액", "제공 수량"],
    "예산항목": ["비용 항목", "산출 기준", "기준 단위", "예상 비용"],
    "제작·배송일정": ["단계", "담당·확인처", "예정일", "확정 여부"],
    "예상매출": ["예상 매출 항목", "판매가 가정", "수량 가정"],
    "예상비용": ["비용 항목", "산출 기준", "기준", "예상 비용"],
}


def table_text(key: str, value: str) -> str:
    """표 JSON → 항목 글. 첫 줄은 열 이름."""
    try:
        rows = json.loads(value or "[]")
    except ValueError:
        return value
    if not isinstance(rows, list):
        return value
    lines = [" | ".join(TABLES[key])]
    for row in rows:
        if isinstance(row, list) and any(str(c).strip() for c in row):
            lines.append(" | ".join(str(c).replace("|", "/").replace("\n", " ").strip() for c in row))
    return "\n".join(lines) if len(lines) > 1 else ""


def table_value(key: str, text: str) -> str:
    """table_text의 반대. 열 이름 줄은 건너뛴다."""
    head = " | ".join(TABLES[key])
    rows = []
    for line in text.split("\n"):
        line = line.strip()
        if not line or line == head:
            continue
        cells = [c.strip() for c in line.split("|")]
        rows.append((cells + [""] * len(TABLES[key]))[: len(TABLES[key])])
    return json.dumps(rows, ensure_ascii=False) if rows else ""


def section_table(template_id: str) -> dict[str, list[str]]:
    return FUNDING_SECTIONS if template_id == "funding" else PLAN_SECTIONS


def step_sections(template_id: str, version: int = 1) -> list[str]:
    """화면 단계(1~8) 순서의 서버 항목 id. 양식 목차 순서와 같다."""
    try:
        return [meta.section_id for meta in templates.get(template_id, version).sections]
    except KeyError:
        return []


def reviewed_steps(template_id: str, fields: dict, version: int = 1) -> set[str]:
    """새 화면의 '항목 저장'(section:n = saved)으로 직접 확인한 단계의 서버 항목 id."""
    ids = step_sections(template_id, version)
    return {ids[n - 1] for n in range(1, len(ids) + 1) if fields.get(f"section:{n}") == "saved"}


def _review_marks(step_ids: list[str], sections: list[dict], ui: dict) -> dict:
    """서버 항목 검토 상태(reviewed_revision)를 화면의 section:n 으로. 확인 뒤 고친 항목은 다시 확인해야 한다."""
    by_id = {s["section_id"]: s for s in sections}
    marks = {}
    for n, sid in enumerate(step_ids, start=1):
        section = by_id.get(sid)
        if not section or not section.get("revision"):
            if f"section:{n}" in ui:
                marks[f"section:{n}"] = ui[f"section:{n}"]
            continue
        if section.get("reviewed_revision") == section["revision"]:
            marks[f"section:{n}"] = "saved"
    return marks


def section_texts(template_id: str, fields: dict) -> dict[str, str]:
    """화면 입력값으로 만든 항목별 본문. 입력칸이 모두 없는 항목은 빼서 기존 글을 지키게 한다."""
    out = {}
    for sid, labels in section_table(template_id).items():
        if not any(label_key(label) in {label_key(k) for k in fields} for label in labels):
            continue
        parts = []
        for label in labels:
            value = value_of(fields, label).strip()
            if value and label_key(label) in TABLES:
                value = table_text(label_key(label), value)
            if value:
                parts.append(value if len(labels) == 1 else f"[{label}]\n{value}")
        out[sid] = "\n\n".join(parts)
    return out


def _fields_from_section(labels: list[str], text: str) -> dict:
    """section_texts의 반대. '[라벨]' 머리가 없는 예전 글은 첫 입력칸에 통째로 넣는다."""
    if len(labels) == 1:
        return {label_key(labels[0]): text}
    found, current = {}, None
    for line in text.split("\n"):
        head = re.fullmatch(r"\[(.+)\]", line.strip())
        if head and head.group(1) in labels:
            current = head.group(1)
            found[current] = []
        elif current:
            found[current].append(line)
    if not found:
        return {label_key(labels[0]): text}
    out = {label_key(k): "\n".join(v).strip() for k, v in found.items()}
    return {k: table_value(k, v) if k in TABLES else v for k, v in out.items()}


def structured_fields(doc: dict, sections: list[dict], common: bool) -> dict:
    form = FUNDING if doc.get("template_id") == "funding" else BRAND_PLAN if common else PROJECT_PLAN
    fields = {"양식": form, "문서명": doc.get("title") or ""}
    table = section_table(doc.get("template_id") or "")
    for section in sections:
        text = (section.get("text") or "").strip()
        if text and section["section_id"] in table:
            fields.update(_fields_from_section(table[section["section_id"]], text))
    # 항목 글이 기준이다(새 화면은 저장할 때마다 항목 글도 쓰고, 예전 화면·AI는 항목 글만 고친다).
    ui = {k: v for k, v in (doc.get("ui") or {}).items() if not re.fullmatch(r"section:\d", k)}
    step_ids = step_sections(doc.get("template_id") or "", doc.get("template_version") or 1)
    marks = _review_marks(step_ids, sections, doc.get("ui") or {})
    return {**fields, **ui, **{k: v for k, v in fields.items() if k not in ("양식", "문서명")}, **marks}


def sns_fields(post: dict) -> dict:
    if post.get("ui"):
        return post["ui"]
    fields = {"양식": SNS, "문서명": post.get("title") or "", "본문": post.get("body") or "",
              "해시태그": post.get("hashtags") or ""}
    return {k: v for k, v in fields.items() if v}


# ── 일정 ──
def task_columns(name: str, status: str, fields: dict) -> dict:
    return {"title": short(name, 200), "date": day(value_of(fields, "날짜")) or "", "done": status == "완료",
            "note": short(value_of(fields, "내용", "메모"), 2000) or ""}


def task_fields(task: dict) -> dict:
    fields = dict(task.get("ui") or {})
    if task.get("repeat") in ("weekly", "monthly") and not fields.get("반복묶음"):
        fields.update({"반복": task["repeat"], "반복묶음": str(task.get("series_id") or "")})
    fields["날짜"] = task.get("date") or ""
    fields["내용"] = task.get("note") or fields.get("내용") or ""
    return fields


def task_status(task: dict) -> str:
    if task.get("done"):
        return "완료"
    return (task.get("ui_status") if task.get("ui_status") in ("예정", "진행 중") else None) or "예정"


# ── 정산 ──
def ledger_columns(name: str, fields: dict) -> dict:
    amount = number(value_of(fields, "금액"))
    return {"type": "expense" if value_of(fields, "유형") == "지출" else "income", "title": short(name, 200),
            "amount": amount, "date": day(value_of(fields, "날짜")) or dt.date.today().isoformat(),
            "note": short(value_of(fields, "메모", "내용"), 1000) or ""}


def ledger_fields(entry: dict) -> dict:
    fields = dict(entry.get("ui") or {})
    income = entry.get("type") == "income"
    fields.update({"유형": "수입" if income else "지출", "금액": str(entry.get("amount") or 0), "날짜": entry.get("date") or ""})
    if not entry.get("ui"):
        # 예전 수입 내역은 받은 돈을 적은 것이다.
        fields["입금액"] = str(entry.get("amount") or 0) if income else "0"
        if entry.get("note"):
            fields["메모"] = entry["note"]
    return fields


def sale_fields(record: dict) -> dict:
    """예전 판매 기록(금액이 있는 판매)을 정산 수입으로 보여준다. 입금액은 지금까지 받은 판매 입금."""
    fields = {"유형": "수입", "금액": str(int(record.get("amount") or 0)), "입금액": str(int(record.get("paid_total") or 0)),
              "날짜": record.get("date") or "", "판매기록": "true"}
    if record.get("contact_name"):
        fields["거래처"] = record["contact_name"]
    if record.get("note"):
        fields["메모"] = record["note"]
    return fields


# ── 참고 자료 ──
def is_contact(fields: dict) -> bool:
    return value_of(fields, "유형") == "거래처"


def item_fields(item: dict) -> dict:
    if item.get("ui"):
        return item["ui"]
    return {k: v for k, v in {"자료이름": item.get("title") or "", "내용": item.get("content") or "", "유형": "기록"}.items() if v}


def contact_fields(contact: dict) -> dict:
    if contact.get("ui"):
        return contact["ui"]
    detail = "\n".join(x for x in (contact.get("category"), contact.get("contact"), contact.get("note")) if x)
    return {k: v for k, v in {"자료이름": contact.get("name") or "", "유형": "거래처", "내용": detail}.items() if v}
