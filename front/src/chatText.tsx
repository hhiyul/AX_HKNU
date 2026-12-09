import type { ReactNode } from "react";

const INLINE = /(\*\*([^*\n]+?)\*\*|__([^_\n]+?)__|`([^`\n]+?)`|\[([^\]\n]+?)\]\(([^)\s]+?)\)|(?<![*\w])\*([^*\n]+?)\*(?![*\w]))/g;

function inline(line: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of line.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(line.slice(last, at));
    const k = `${key}-${n++}`;
    if (m[2] ?? m[3]) out.push(<strong key={k}>{m[2] ?? m[3]}</strong>);
    else if (m[4]) out.push(<code key={k}>{m[4]}</code>);
    else if (m[5]) out.push(<span key={k}>{m[5]}</span>);
    else if (m[7]) out.push(<em key={k} style={{ fontStyle: "normal", fontWeight: 600 }}>{m[7]}</em>);
    last = at + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

function lineParts(raw: string) {
  const heading = raw.match(/^\s{0,3}#{1,6}\s+(.*)$/);
  if (heading) return { heading: true, text: heading[1].replace(/\s+#+\s*$/, "") };
  if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(raw)) return { heading: false, text: "" };
  const bullet = raw.match(/^(\s*)[-*+]\s+(.*)$/);
  if (bullet) return { heading: false, text: `${bullet[1]}• ${bullet[2]}` };
  const quote = raw.match(/^\s*>\s?(.*)$/);
  if (quote) return { heading: false, text: quote[1] };
  return { heading: false, text: raw };
}

/** AI 답변의 마크다운 기호(**, #, - 등)를 화면용 글자로 바꿔 보여준다. */
export function ChatText({ text }: { text: string }) {
  const lines = text.replace(/^```\w*\s*$/gm, "").split("\n");
  return (
    <>
      {lines.map((raw, i) => {
        const { heading, text: t } = lineParts(raw);
        const body = heading ? <strong>{inline(t, `l${i}`)}</strong> : inline(t, `l${i}`);
        return (
          <span key={i}>
            {body}
            {i < lines.length - 1 ? "\n" : ""}
          </span>
        );
      })}
    </>
  );
}

/** 복사·저장용: 마크다운 기호를 뺀 글자. */
export function plainChatText(text: string) {
  return text
    .replace(/^```\w*\s*$/gm, "")
    .split("\n")
    .map((raw) => lineParts(raw).text)
    .join("\n")
    .replace(/\*\*([^*\n]+?)\*\*|__([^_\n]+?)__/g, "$1$2")
    .replace(/`([^`\n]+?)`/g, "$1")
    .replace(/\[([^\]\n]+?)\]\(([^)\s]+?)\)/g, "$1")
    .replace(/(?<![*\w])\*([^*\n]+?)\*(?![*\w])/g, "$1");
}
