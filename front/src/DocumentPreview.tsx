import { useEffect, useState } from "react";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { Button, PageHeader } from "./components";
import { labelKey, valueOf, type Entry, type Fields } from "./model";
import { readDocumentImages } from "./DocumentImages";
import {
  EXTRA_REWARDS,
  TABLES,
  num,
  readRows,
  tableKind,
  won,
} from "./documentTables";

type TableKind = keyof typeof TABLES | "extra";
export default function DocumentPreview({
  entry,
  fields,
  projectName,
  sections,
  back,
  list,
  exportFile,
}: {
  entry?: Entry;
  fields: Fields;
  projectName: string;
  sections: { id: string; name: string }[];
  back: () => void;
  list?: () => void;
  exportFile: (format: "Word" | "PDF" | "텍스트(.md)") => void;
}) {
  const [groups, setGroups] = useState<
    { title: string; labels: string[]; tables: TableKind[] }[]
  >(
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
        const tables: TableKind[] = [];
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
          if (p["data-name"] === "Structured table") {
            const kind = tableKind(text(p.children?.[0]));
            if (kind && !tables.includes(kind)) tables.push(kind);
          }
          if (p["data-name"] === "Action / 리워드 추가") tables.push("extra");
          (p.children || []).forEach(walk);
        };
        walk(tree);
        return {
          title: section.name.split("/").at(-1)!.trim(),
          labels,
          tables,
        };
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
          <>
            <Button onClick={back}>
              <ArrowLeft size={15} />
              문서로 돌아가기
            </Button>
            {list && <Button onClick={list}>문서 목록</Button>}
          </>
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
            {g.tables.map((kind) => (
              <PreviewTable key={kind} kind={kind} fields={fields} />
            ))}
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

function PreviewTable({ kind, fields }: { kind: TableKind; fields: Fields }) {
  const extra = kind === "extra";
  const def = extra ? null : TABLES[kind];
  const rows = readRows(fields, extra ? EXTRA_REWARDS.key : def!.key);
  if (!rows.length) return null;
  const heads = extra
    ? EXTRA_REWARDS.columns
    : [...def!.columns.map((c) => c.label), ...(def!.total ? [def!.total.label] : [])];
  const cell = (row: string[], i: number) => {
    if (extra) return i === 2 && row[i] ? won(num(row[i])) : row[i] || "";
    const col = def!.columns[i];
    if (!col) return won(num(row[def!.total!.price]) * num(row[def!.total!.count]));
    if (col.type === "money") return row[i] ? won(num(row[i])) : "";
    if (col.type === "count") return row[i] ? `${num(row[i]).toLocaleString("ko-KR")}개` : "";
    return row[i] || "";
  };
  return (
    <div className="doc-document-tables">
      <table>
        <caption className="sr-only">{extra ? "추가 리워드" : def!.title}</caption>
        <thead>
          <tr>
            {heads.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {heads.map((h, i) => (
                <td key={h}>{cell(row, i)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
