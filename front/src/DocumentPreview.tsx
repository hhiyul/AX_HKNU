import { useEffect, useState } from "react";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { Button, PageHeader } from "./components";
import { labelKey, valueOf, type Entry, type Fields } from "./model";
import { readDocumentImages } from "./DocumentImages";
export default function DocumentPreview({
  entry,
  fields,
  projectName,
  sections,
  back,
  exportFile,
}: {
  entry?: Entry;
  fields: Fields;
  projectName: string;
  sections: { id: string; name: string }[];
  back: () => void;
  exportFile: (format: "Word" | "PDF" | "텍스트(.md)") => void;
}) {
  const [groups, setGroups] = useState<{ title: string; labels: string[] }[]>(
    [],
  );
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
            if (label && !labels.includes(label)) labels.push(label);
          }
          (p.children || []).forEach(walk);
        };
        walk(tree);
        return { title: section.name.split("/").at(-1)!.trim(), labels };
      }),
    ).then((g) => {
      if (active) setGroups(g);
    });
    return () => {
      active = false;
    };
  }, [sections.map((s) => s.id).join(",")]);
  const images = readDocumentImages(fields, []),
    title = fields.문서명 || entry?.name || "문서 미리보기",
    completed = entry?.status === "작성 완료";
  const getValue = (label: string) =>
    valueOf(fields, labelKey(label)) ||
    (/제품.*소개/.test(label) ? valueOf(fields, "제품소개", "소개문구") : "");
  const legacyBody = valueOf(fields, "본문", "내용");
  return (
    <div className="page document-preview-page">
      <PageHeader
        title="미리보기·다운로드"
        description="현재 문서에 작성한 내용으로 확인해요."
        actions={
          <Button onClick={back}>
            <ArrowLeft size={15} />
            문서로 돌아가기
          </Button>
        }
      />
      <div className="document-preview-toolbar">
        <span>{completed ? "작성 완료 문서" : "작성 중 · 초안"}</span>
        <div>
          {(["Word", "PDF", "텍스트(.md)"] as const).map((f) => (
            <Button key={f} onClick={() => exportFile(f)}>
              <Download size={15} />
              {f} 내려받기
            </Button>
          ))}
        </div>
      </div>
      <article className="document-preview-paper">
        <header>
          <FileText size={22} />
          <h1>{title}</h1>
          <p>
            {projectName} · {fields.양식 || "문서"}
          </p>
        </header>
        {images.length > 0 && (
          <div className="document-preview-images">
            {images.map((i) => (
              <img key={i.id} src={i.src} alt={i.name} />
            ))}
          </div>
        )}
        {groups.map((g, i) => (
          <section key={g.title}>
            <h2>
              {String(i + 1).padStart(2, "0")} · {g.title}
            </h2>
            <dl>
              {g.labels.map((label) => (
                <div key={label}>
                  <dt>{label.replace(/\((필수|선택)\)/g, "").trim()}</dt>
                  <dd className={getValue(label) ? "" : "not-written"}>
                    {getValue(label) || "아직 작성하지 않았어요."}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        {legacyBody && (
          <details className="document-preview-legacy">
            <summary>이전 작성 내용 보기</summary>
            <p>{legacyBody}</p>
          </details>
        )}
        {!groups.length && !legacyBody && !images.length && (
          <p className="not-written">
            작성한 내용이 없어요. 문서에서 내용을 입력한 뒤 다시 확인하세요.
          </p>
        )}
      </article>
    </div>
  );
}
