import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Package, ArrowRight } from "lucide-react";
import { Modal, Button } from "./components";
import { labelKey, valueOf, type Entry, type Fields } from "./model";
export function DocumentProducts({
  products,
  fields,
  onClose,
  onApply,
}: {
  products: Entry[];
  fields: Fields;
  onClose: () => void;
  onApply: (patch: Fields) => void;
}) {
  const [chosen, setChosen] = useState(
    (fields.productIds || "").split(",").filter(Boolean),
  );
  return (
    <Modal
      title="문서에 사용할 제품 선택"
      className="document-products-dialog"
      onClose={onClose}
    >
      <p>
        현재 브랜드에 등록된 제품을 선택하세요. 다른 브랜드의 제품은 표시하지
        않아요.
      </p>
      <div className="document-product-options">
        {products.map((e) => (
          <label key={e.id}>
            <input
              type="checkbox"
              checked={chosen.includes(e.id)}
              onChange={(ev) =>
                setChosen((v) =>
                  ev.target.checked
                    ? [...v, e.id]
                    : v.filter((x) => x !== e.id),
                )
              }
            />
            {e.fields.image ? (
              <img src={e.fields.image} alt="" />
            ) : (
              <Package size={20} aria-hidden="true" />
            )}
            <span>
              <strong>{e.name}</strong>
              <small>
                {valueOf(e.fields, "소재")} ·{" "}
                {Number(
                  valueOf(e.fields, "기본 판매가", "기본판매가") || 0,
                ).toLocaleString()}
                원
              </small>
            </span>
          </label>
        ))}
      </div>
      {!products.length && (
        <p>등록한 제품이 없어요. 제품 관리에서 먼저 등록해 주세요.</p>
      )}
      <div className="row">
        <Button onClick={onClose}>취소</Button>
        <Button
          primary
          onClick={() =>
            onApply({
              productIds: chosen.join(","),
              productSnapshot: JSON.stringify(
                products
                  .filter((e) => chosen.includes(e.id))
                  .map((e) => ({
                    id: e.id,
                    name: e.name,
                    price: valueOf(e.fields, "기본 판매가", "기본판매가"),
                  })),
              ),
            })
          }
        >
          선택한 제품 적용
        </Button>
      </div>
    </Modal>
  );
}
export function DocumentReview({
  name,
  fields,
  sections,
  onClose,
  onEdit,
  onComplete,
  onPreview,
}: {
  name: string;
  fields: Fields;
  sections: { id: string; name: string }[];
  onClose: () => void;
  onEdit: (id: string) => void;
  onComplete: () => void;
  onPreview: () => void;
}) {
  const [checks, setChecks] = useState<
    { id: string; title: string; missing: string[] }[] | null
  >(null);
  useEffect(() => {
    let active = true;
    Promise.all(
      sections.map(async (section) => {
        const tree = await fetch(
          `/screens/${section.id.replace(":", "-")}.json`,
        ).then((r) => r.json());
        const labels: string[] = [];
        const text = (n: any): string =>
          n && typeof n === "object"
            ? (n.props?.children || []).map(text).join(" ")
            : String(n ?? "");
        const walk = (n: any) => {
          if (!n || typeof n !== "object") return;
          const p = n.props || {};
          if (/^Field\s*\/|AX \/ HF \/ Field/.test(p["data-name"] || "")) {
            const label = text(p.children?.[0]).trim();
            if (/필수/.test(label)) labels.push(label);
          }
          (p.children || []).forEach(walk);
        };
        walk(tree);
        return {
          id: section.id,
          title: section.name.split("/").at(-1)!.trim(),
          missing: labels.filter(
            (label) => !valueOf(fields, labelKey(label)).trim(),
          ),
        };
      }),
    )
      .then((result) => {
        if (active) setChecks(result);
      })
      .catch(() => {
        if (active) setChecks([]);
      });
    return () => {
      active = false;
    };
  }, [sections.map((s) => s.id).join(",")]);
  const missing = checks?.filter((c) => c.missing.length) || [],
    complete = !!checks?.length && !missing.length;
  return (
    <Modal
      title="문서 검토"
      className="document-review-dialog"
      onClose={onClose}
    >
      <p>{name}</p>
      {checks ? (
        <>
          <div className="document-review-summary">
            {complete ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <strong>
              {complete
                ? "필수 항목을 모두 작성했어요."
                : `${missing.length}개 항목에 작성할 내용이 남아 있어요.`}
            </strong>
          </div>
          <div className="document-review-checks">
            {checks.map((c, i) => (
              <div key={c.id}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{c.title}</strong>
                  <small>
                    {c.missing.length
                      ? c.missing.join(" · ")
                      : "필수 항목 작성됨"}
                  </small>
                </div>
                <Button onClick={() => onEdit(c.id)}>
                  확인
                  <ArrowRight size={14} />
                </Button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p>작성한 항목을 확인하고 있어요.</p>
      )}
      <div className="row">
        <Button onClick={onClose}>문서로 돌아가기</Button>
        <Button onClick={onPreview}>
          {complete ? "미리보기" : "초안 미리보기"}
        </Button>
        {complete && (
          <Button primary onClick={onComplete}>
            작성 완료로 저장
          </Button>
        )}
      </div>
    </Modal>
  );
}
