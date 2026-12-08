import { useEffect, useState } from "react";
import { Button, Modal } from "./components";
import { labelKey, valueOf, type Fields } from "./model";
// 문서 작성 화면에서 고칠 항목(첫 입력칸)의 라벨과 필드 키.
export function fieldTarget(origin: string): Promise<{ label: string; key: string }> {
  return fetch(`/screens/${origin.replace(":", "-")}.json`)
    .then((r) => r.json())
    .then((tree) => {
      let label = "";
      const text = (n: any): string =>
        typeof n === "object"
          ? (n.props?.children || []).map(text).join(" ")
          : String(n ?? "");
      const visit = (n: any) => {
        if (!n || typeof n !== "object") return;
        const name = n.props?.["data-name"] || "";
        if (!label && /^Field\s*\/|AX \/ HF \/ Field/.test(name))
          label = text(n.props.children?.[0]).trim();
        (n.props?.children || []).forEach(visit);
      };
      visit(tree);
      return { label: label || "문서 본문", key: label ? labelKey(label) : "본문" };
    })
    .catch(() => ({ label: "문서 본문", key: "본문" }));
}

export default function DocumentComparison({
  origin,
  fields,
  fallback,
  onClose,
  onApply,
}: {
  origin: string;
  fields: Fields;
  fallback: string;
  onClose: () => void;
  onApply: (patch: Fields) => void;
}) {
  const [target, setTarget] = useState<{ label: string; key: string } | null>(
    null,
  );
  useEffect(() => {
    let active = true;
    fieldTarget(origin).then((t) => active && setTarget(t));
    return () => {
      active = false;
    };
  }, [origin]);
  const before = target ? valueOf(fields, target.key) : "",
    proposal = fields["AI 수정안"] || fallback;
  return (
    <Modal
      title="기존 글과 수정안을 비교하세요."
      className="document-comparison-dialog"
      onClose={onClose}
    >
      <p className="comparison-section">
        {target?.label || "문서 항목을 확인하고 있어요."}
      </p>
      <div className="comparison-columns">
        <section>
          <h3>현재 작성 상태</h3>
          <div className="comparison-text">
            {before ||
              "아직 작성한 내용이 없어요. 수정안을 확인하고 첫 글로 반영할 수 있어요."}
          </div>
        </section>
        <section>
          <h3>AI 수정안{!fields["AI 수정안"] && fallback && <span>로컬 예시</span>}</h3>
          <div className="comparison-text">
            {proposal || "수정 요청을 입력해 수정안을 준비해 주세요."}
          </div>
        </section>
      </div>
      <div className="row">
        <Button onClick={onClose}>취소</Button>
        <Button
          primary
          disabled={!target || !proposal.trim()}
          onClick={() =>
            target && onApply({ [target.key]: proposal, "AI 수정안": proposal })
          }
        >
          확인하고 반영
        </Button>
      </div>
    </Modal>
  );
}
