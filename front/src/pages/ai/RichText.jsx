// AI 답변 글을 문단·목록·굵게로 보여 준다. 마크다운 기호(**, -, #)는 화면에 그대로 나오지 않는다.
//   빈 줄 = 문단 구분, '• '·'- '·'* ' = 점 목록, '1. ' = 번호 줄, '**글**' = 굵게, '# 제목' = 굵은 줄
function inline(text, key) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g)
  return parts.map((p, i) =>
    p.startsWith('**') && p.endsWith('**') && p.length > 4 ? <strong key={`${key}-${i}`}>{p.slice(2, -2)}</strong> : p.replace(/\*\*/g, ''),
  )
}

export default function RichText({ text, className = '' }) {
  const blocks = String(text || '').replace(/\r/g, '').split(/\n{2,}/)
  return (
    <div className={`ai-rich ${className}`}>
      {blocks.map((block, bi) => {
        const lines = block.split('\n').filter((l) => l.trim() !== '')
        if (!lines.length) return null
        const out = []
        let list = null
        const flush = () => {
          if (list) out.push(<ul key={`ul-${out.length}`}>{list}</ul>)
          list = null
        }
        lines.forEach((raw, li) => {
          const line = raw.trimEnd()
          const bullet = line.match(/^\s*(?:[•·\-*])\s+(.*)$/)
          if (bullet) {
            list = list || []
            list.push(<li key={li}>{inline(bullet[1], `${bi}-${li}`)}</li>)
            return
          }
          flush()
          const head = line.match(/^#{1,6}\s+(.*)$/)
          if (head) out.push(<strong key={li} className="ai-rich__line">{inline(head[1], `${bi}-${li}`)}</strong>)
          else out.push(<span key={li} className="ai-rich__line">{inline(line, `${bi}-${li}`)}</span>)
        })
        flush()
        return (
          <div key={bi} className="ai-rich__block">
            {out}
          </div>
        )
      })}
    </div>
  )
}

// 복사할 때는 마크다운 기호를 뺀 글로
export function plainText(text) {
  return String(text || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*]\s+/gm, '• ')
}
