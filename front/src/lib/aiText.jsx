// AI 답변 글: 마크다운 기호를 화면·복사 글에 그대로 남기지 않는다(굵게만 살림).
const INLINE = /\*\*(.+?)\*\*|__(.+?)__|`([^`]+)`|\[([^\]]+)\]\([^)]*\)/g
const stripSoft = (s) => s.replace(/\*(\S[^*\n]*?)\*/g, '$1')

export function inline(text) {
  const out = []
  let last = 0
  let k = 0
  let m
  INLINE.lastIndex = 0
  while ((m = INLINE.exec(text))) {
    if (m.index > last) out.push(stripSoft(text.slice(last, m.index)))
    if (m[1] || m[2]) out.push(<strong key={k++}>{m[1] || m[2]}</strong>)
    else out.push(m[3] || m[4])
    last = INLINE.lastIndex
  }
  out.push(stripSoft(text.slice(last)))
  return out
}

export function lineKind(raw) {
  if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(raw)) return { type: 'gap' }
  if (/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(raw)) return { type: 'skip' }
  if (!raw.trim()) return { type: 'gap' }
  const h = raw.match(/^\s*#{1,6}\s+(.*)$/)
  if (h) return { type: 'head', text: h[1] }
  const b = raw.match(/^(\s*)[-*•]\s+(.*)$/)
  if (b) return { type: 'bullet', text: b[2], nested: b[1].length > 0 }
  const q = raw.match(/^\s*>\s?(.*)$/)
  if (q) return { type: 'text', text: q[1] }
  if (/^\s*\|.*\|\s*$/.test(raw)) {
    return { type: 'text', text: raw.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()).filter(Boolean).join(' · ') }
  }
  return { type: 'text', text: raw }
}

export function plainText(text) {
  return String(text || '')
    .replace(/\r/g, '')
    .split('\n')
    .map((raw) => {
      const l = lineKind(raw)
      if (l.type === 'skip') return null
      if (l.type === 'gap') return ''
      const body = stripSoft(l.text.replace(INLINE, (_, a, b, c, d) => a || b || c || d))
      return l.type === 'bullet' ? `• ${body}` : body
    })
    .filter((x) => x !== null)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
