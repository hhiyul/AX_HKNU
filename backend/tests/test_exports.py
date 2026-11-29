"""산출물과 저장된 상품 기획 내보내기(TXT/MD) 테스트."""
from urllib.parse import quote

import pytest


@pytest.fixture
async def url(client, login):
    await login(client)
    project = (await client.post("/projects", json={"name": "칠보 팔찌"})).json()
    return f"/projects/{project['id']}"


async def make_document(client, url, title="상품 기획서", content="# 상품 기획서\n\n- 고객: [30대](https://example.com/a)"):
    res = await client.post(f"{url}/items/document", json={"title": title, "content": content})
    assert res.status_code == 201, res.text
    return res.json()


async def test_document_markdown_export(client, url):
    document = await make_document(client, url)
    res = await client.get(f"{url}/items/document/{document['key']}/export/md")
    assert res.status_code == 200
    assert res.headers["content-type"].startswith("text/markdown")
    assert res.text == document["content"]
    assert quote("상품 기획서.md") in res.headers["content-disposition"]


async def test_document_text_export_keeps_link_targets(client, url):
    document = await make_document(client, url)
    res = await client.get(f"{url}/items/document/{document['key']}/export/txt")
    assert res.status_code == 200 and res.headers["content-type"].startswith("text/plain")
    assert "#" not in res.text
    assert "상품 기획서" in res.text and "30대 (https://example.com/a)" in res.text


async def test_document_export_uses_saved_content_not_draft(client, url):
    document = await make_document(client, url)
    key = document["key"]
    await client.put(f"{url}/items/document/{key}", json={"content": "임시", "as_draft": True, "revision": 1})
    assert (await client.get(f"{url}/items/document/{key}/export/md")).text == document["content"]


async def test_document_export_rejects_other_formats_and_owners(client, url, login):
    document = await make_document(client, url)
    base = f"{url}/items/document/{document['key']}/export"
    assert (await client.get(f"{base}/html")).status_code == 422
    assert (await client.get(f"{url}/items/document/nope/export/md")).status_code == 404
    await login(client, email="b@test.com")
    assert (await client.get(f"{base}/md")).status_code == 404


async def test_plan_export_lists_products_and_records(client, url, db):
    product = {"name": "칠보 팔찌", "intent": "선물용", "material": "은", "process": "소성", "photo_ids": [],
               "cost": 12000, "sale_price": 35000, "price_estimated": True, "quantity_date": "2026-11-26",
               "options": [{"name": "청색", "size": "M", "color": "청색", "sale_price": 0, "initial_quantity": 1,
                            "produced_quantity": 0, "sold_quantity": 0, "replenishment_threshold": 0}], "status": "registered"}
    assert (await client.post(f"{url}/products", json=product)).status_code == 201
    await client.post(f"{url}/items/record", json={"title": "고객 정리", "content": "30대 직장인"})
    res = await client.get(f"{url}/plan-export/md")
    assert res.status_code == 200 and res.headers["content-type"].startswith("text/markdown")
    text = res.text
    assert text.startswith("# 상품 기획 · 칠보 팔찌")
    assert "## 칠보 팔찌 · 등록 완료" in text
    assert "- 판매가: 35,000원 (예상)" in text and "- 제작원가: 12,000원" in text and "- 옵션: 청색" in text
    assert "## AI와 함께 정리한 내용: 고객 정리\n\n30대 직장인" in text
    plain = (await client.get(f"{url}/plan-export/txt")).text
    assert "#" not in plain and "칠보 팔찌 · 등록 완료" in plain
    assert (await client.get(f"{url}/plan-export/html")).status_code == 422


async def test_document_docx_export(client, url):
    import io
    import zipfile

    document = await make_document(client, url, content="# 상품 기획서\n\n| 항목 | 값 |\n|---|---|\n| 가격 | 35,000원 |")
    res = await client.get(f"{url}/items/document/{document['key']}/export/docx")
    assert res.status_code == 200, res.text
    assert res.headers["content-type"].startswith("application/vnd.openxmlformats-officedocument")
    with zipfile.ZipFile(io.BytesIO(res.content)) as archive:
        xml = archive.read("word/document.xml").decode("utf-8")
    assert "상품 기획서" in xml and "35,000원" in xml


async def test_document_pdf_export(client, url):
    document = await make_document(client, url)
    res = await client.get(f"{url}/items/document/{document['key']}/export/pdf")
    assert res.status_code == 200, res.text
    assert res.headers["content-type"] == "application/pdf" and res.content.startswith(b"%PDF")


async def test_plan_export_as_docx(client, url):
    res = await client.get(f"{url}/plan-export/docx")
    assert res.status_code == 200 and res.content.startswith(b"PK")


async def test_missing_converter_is_reported(client, url, monkeypatch):
    from app.ai import export

    monkeypatch.setattr(export.shutil, "which", lambda name: None)
    monkeypatch.delenv("PANDOC_PATH", raising=False)
    document = await make_document(client, url)
    res = await client.get(f"{url}/items/document/{document['key']}/export/docx")
    assert res.status_code == 503 and res.json()["code"] == "PANDOC_UNAVAILABLE"


async def test_docx_export_never_embeds_local_or_remote_files(client, url):
    import io
    import zipfile

    content = "# 문서\n\n![비밀](/etc/passwd)\n\n![원격][r]\n\n<img src=\"/etc/hostname\">\n\n[r]: http://169.254.169.254/x"
    document = await make_document(client, url, content=content)
    res = await client.get(f"{url}/items/document/{document['key']}/export/docx")
    assert res.status_code == 200, res.text
    with zipfile.ZipFile(io.BytesIO(res.content)) as archive:
        assert not [name for name in archive.namelist() if name.startswith("word/media/")]
        assert "비밀" in archive.read("word/document.xml").decode("utf-8")
