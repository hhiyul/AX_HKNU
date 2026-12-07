// 문서 관리 화면에서 함께 쓰는 계산·형식·내려받기 함수
import { DOC_KINDS, DOC_STEPS, stepDone } from '../../data/docSteps.js'

export const STATUS = { draft: '작성 중', review: '검토 필요', done: '작성 완료' }

// 목록 첫 줄에 쓰는 종류 이름: 펀딩은 '펀딩 상세페이지', 사업계획서는 묶음 이름
export function kindName(kind) {
  const k = DOC_KINDS[kind]
  if (!k) return '문서'
  return k.group === '사업계획서' ? k.group : k.label
}

// 목록 필터(?kind=): funding · plan · brandPlan · sns
export function inFilter(doc, f) {
  const g = DOC_KINDS[doc.kind]?.group
  if (!f || f === 'all') return true
  if (f === 'funding') return g === '펀딩'
  if (f === 'plan') return g === '사업계획서'
  if (f === 'brandPlan') return doc.kind === 'brandPlan'
  if (f === 'sns') return doc.kind === 'sns'
  return true
}

export function scopeName(projectId, projects) {
  if (!projectId) return null
  return projects.find((p) => p.id === projectId)?.name || null
}

// '펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 펀딩'
export function docMeta(doc, projects) {
  const proj = scopeName(doc.projectId, projects)
  return [kindName(doc.kind), proj || '브랜드 전체', doc.purpose || (proj ? '' : '공통 문서')].filter(Boolean).join(' · ')
}

// 최근 수정 · 오늘 / 어제 / 3일 전 / 2026.11.20
export function ago(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  const t = new Date()
  const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const diff = Math.round((day(t) - day(d)) / 86400000)
  if (diff <= 0) return '오늘'
  if (diff === 1) return '어제'
  if (diff < 7) return `${diff}일 전`
  return iso.slice(0, 10).replaceAll('-', '.')
}

// 11월 28일
export function md(date) {
  if (!date) return '날짜 미정'
  const [, m, d] = String(date).slice(0, 10).split('-')
  return `${Number(m)}월 ${Number(d)}일`
}

export const stepsOf = (doc) => DOC_STEPS[doc?.kind] || []

// 검토 줄 번호 접두어: 펀딩 F01, 사업계획서 B01, SNS S01
export function stepCode(kind, i) {
  const p = DOC_KINDS[kind]?.group === '사업계획서' ? 'B' : kind === 'sns' ? 'S' : 'F'
  return `${p}${String(i + 1).padStart(2, '0')}`
}

// 단계 이름에서 앞 번호('F02 · ')와 끝 '(선택)'을 뗀 이름
export const plainLabel = (label) =>
  String(label || '')
    .replace(/^[A-Z]\d{2}\s*·\s*/, '')
    .replace(/\s*\((선택|필수)\)\s*$/, '')

// 아직 정하지 않은 내용이 적힌 항목(미확정 정보): '미정', '확인 중', '추후' 같은 말이 있으면
const UNSURE = /(미정|미확정|확인 중|확인중|추후|TBD|\?\?)/
export function unsure(doc, key) {
  const v = doc?.steps?.[key]
  if (v == null) return false
  return UNSURE.test(typeof v === 'string' ? v : JSON.stringify(v))
}

// 검토 상황 한 번에 계산. doc.review = { [단계키]: true } 에 직접 확인한 항목을 둔다.
export function reviewState(doc) {
  const steps = stepsOf(doc)
  const items = steps.map((s, i) => {
    const written = stepDone(doc, s.key)
    const open = written && unsure(doc, s.key)
    const checked = written && !open && !!doc?.review?.[s.key]
    let state = 'check' // 작성했고 확인 전
    if (!written) state = s.required ? 'missing' : 'optional'
    else if (open) state = 'unsure'
    else if (checked) state = 'done'
    return { ...s, i, name: plainLabel(s.label), code: stepCode(doc.kind, i), written, open, checked, state }
  })
  const req = items.filter((x) => x.required)
  const opt = items.filter((x) => !x.required)
  const missing = items.filter((x) => x.state === 'missing')
  const unsureItems = items.filter((x) => x.state === 'unsure')
  const toCheck = items.filter((x) => x.state === 'check')
  const checked = items.filter((x) => x.state === 'done')
  const optEmpty = items.filter((x) => x.state === 'optional')
  return {
    items,
    total: items.length,
    checked: checked.length,
    missing,
    unsure: unsureItems,
    toCheck,
    optEmpty,
    req: { total: req.length, done: req.filter((x) => x.checked).length },
    opt: { total: opt.length, done: opt.filter((x) => x.checked).length },
    canComplete: items.length > 0 && missing.length === 0 && unsureItems.length === 0 && toCheck.length === 0,
  }
}

// ── 문서 본문을 단락 목록으로 바꾸기 (미리보기·내려받기 공용) ─────────────────
// 단계 값은 문자열 · 배열 · { 입력키: 값 } 모두 받는다.
const IMG_KEYS = ['src', 'url', 'image', 'dataUrl']
const isImg = (x) =>
  (typeof x === 'string' && /^(data:image|https?:|blob:|\/|\.\/).+/.test(x) && /(data:image|\.(png|jpe?g|webp|gif|svg))/i.test(x)) ||
  (x && typeof x === 'object' && IMG_KEYS.some((k) => typeof x[k] === 'string' && x[k]))
const imgSrc = (x) => (typeof x === 'string' ? x : IMG_KEYS.map((k) => x[k]).find(Boolean))
const COLS = {
  name: '항목', title: '항목', label: '항목', item: '항목', product: '제품',
  price: '금액', amount: '금액', cost: '금액', value: '내용',
  quantity: '수량', qty: '수량', count: '수량', limit: '수량',
  note: '설명', memo: '설명', desc: '설명', description: '설명', feature: '주요 특징',
  date: '날짜', period: '기간', when: '날짜',
}
const MONEY = /^(price|amount|cost)$/

function toBlocks(v, label) {
  const out = []
  if (v == null || v === '') return out
  if (typeof v === 'string' || typeof v === 'number') {
    if (label) out.push({ t: 'h4', text: label })
    out.push({ t: 'p', text: String(v) })
    return out
  }
  if (Array.isArray(v)) {
    const list = v.filter((x) => x != null && x !== '')
    if (!list.length) return out
    if (label) out.push({ t: 'h4', text: label })
    if (list.every(isImg)) {
      out.push({ t: 'img', items: list.map((x) => ({ src: imgSrc(x), caption: (typeof x === 'object' && (x.caption || x.memo || x.alt)) || '본문 이미지' })) })
    } else if (list.every((x) => typeof x !== 'object')) {
      out.push({ t: 'ul', items: list.map(String) })
    } else {
      const keys = [...new Set(list.flatMap((x) => Object.keys(x)))].filter((k) => k !== 'id' && COLS[k])
      const use = keys.length ? keys : [...new Set(list.flatMap((x) => Object.keys(x)))].filter((k) => k !== 'id').slice(0, 3)
      out.push({
        t: 'table',
        head: use.map((k) => COLS[k] || '내용'),
        num: use.map((k) => MONEY.test(k) || ['quantity', 'qty', 'count'].includes(k)),
        rows: list.map((x) => use.map((k) => (MONEY.test(k) && x[k] !== '' && x[k] != null ? `${Number(x[k]).toLocaleString('ko-KR')}원` : String(x[k] ?? '')))),
      })
    }
    return out
  }
  if (typeof v === 'object') {
    if (label) out.push({ t: 'h4', text: label })
    for (const x of Object.values(v)) out.push(...toBlocks(x))
  }
  return out
}

// 단계 하나 → 단락들. fields 정의가 있으면 그 이름을 소제목으로 쓴다(입력이 하나뿐이면 생략).
// 이미지 입력(type 'images')은 doc.images 를 본문 이미지로 넣는다.
export function stepBlocks(step, value, doc) {
  const out = []
  const imgField = step.fields?.find((f) => f.type === 'images')
  if (imgField && doc) {
    const imgs = (doc.images || []).filter((x) => x && !x.deletedAt).map((x) => (typeof x === 'string' ? { src: x } : x)).filter((x) => imgSrc(x))
    if (imgs.length) out.push({ t: 'img', items: imgs.map((x) => ({ src: imgSrc(x), caption: x.caption || '본문 이미지' })) })
  }
  if (value == null) return out
  if (typeof value === 'object' && !Array.isArray(value) && step.fields?.length) {
    const fields = step.fields.filter((f) => f.type !== 'images')
    const single = fields.length === 1
    for (const f of fields) out.push(...toBlocks(value[f.key], single ? undefined : f.label))
    const rest = Object.keys(value).filter((k) => !step.fields.some((f) => f.key === k))
    for (const k of rest) out.push(...toBlocks(value[k]))
    return out
  }
  return out.concat(toBlocks(value))
}

// 문서 전체 → [{ title, blocks, empty }]
export function docSections(doc, { draft } = {}) {
  return stepsOf(doc)
    .map((s) => {
      const blocks = stepDone(doc, s.key) ? stepBlocks(s, doc.steps[s.key], doc) : []
      return { key: s.key, title: s.label, required: s.required, blocks, empty: blocks.length === 0 }
    })
    .filter((x) => !x.empty || draft)
}

// ── 내려받기 ───────────────────────────────────────────────────────
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

export function toMarkdown(doc) {
  const lines = [`# ${doc.title}`, '', `> ${DOC_KINDS[doc.kind]?.label || '문서'}`, '']
  for (const sec of docSections(doc)) {
    lines.push(`## ${sec.title}`, '')
    for (const b of sec.blocks) {
      if (b.t === 'h4') lines.push(`### ${b.text}`, '')
      else if (b.t === 'p') lines.push(b.text, '')
      else if (b.t === 'ul') lines.push(...b.items.map((x) => `- ${x}`), '')
      else if (b.t === 'img') lines.push(...b.items.map((x) => `![${x.caption}](${x.src.startsWith('data:') ? '이미지' : x.src})`), '')
      else if (b.t === 'table') {
        lines.push(`| ${b.head.join(' | ')} |`, `| ${b.head.map((_, i) => (b.num[i] ? '---:' : '---')).join(' | ')} |`)
        lines.push(...b.rows.map((r) => `| ${r.join(' | ')} |`), '')
      }
    }
  }
  return lines.join('\n')
}

export function toHtml(doc) {
  const body = docSections(doc)
    .map((sec) => {
      const inner = sec.blocks
        .map((b) => {
          if (b.t === 'h4') return `<h3>${esc(b.text)}</h3>`
          if (b.t === 'p') return b.text.split('\n').map((l) => `<p>${esc(l)}</p>`).join('')
          if (b.t === 'ul') return `<ul>${b.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
          if (b.t === 'img') return b.items.map((x) => `<p><img src="${esc(x.src)}" alt="${esc(x.caption)}" style="max-width:320px"><br><small>${esc(x.caption)}</small></p>`).join('')
          if (b.t === 'table')
            return `<table><tr>${b.head.map((h, i) => `<th${b.num[i] ? ' class="n"' : ''}>${esc(h)}</th>`).join('')}</tr>${b.rows
              .map((r) => `<tr>${r.map((c, i) => `<td${b.num[i] ? ' class="n"' : ''}>${esc(c)}</td>`).join('')}</tr>`)
              .join('')}</table>`
          return ''
        })
        .join('')
      return `<h2>${esc(sec.title)}</h2>${inner}`
    })
    .join('')
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>${esc(doc.title)}</title><style>
body{font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif;color:#222;line-height:1.7;word-break:keep-all;max-width:720px;margin:40px auto;padding:0 24px}
h1{font-size:24px}h2{font-size:20px;margin-top:32px}h3{font-size:16px}table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}.n{text-align:right}small{color:#666}
</style></head><body><p style="color:#666">${esc(DOC_KINDS[doc.kind]?.label || '문서')}</p><h1>${esc(doc.title)}</h1>${body}</body></html>`
}

const safeName = (s) => String(s || '문서').replace(/[\\/:*?"<>|]/g, '').trim() || '문서'

function save(blob, name) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  document.body.appendChild(a)
  a.click()
  setTimeout(() => {
    a.remove()
    URL.revokeObjectURL(a.href)
  }, 1000)
}

export function downloadMd(doc) {
  save(new Blob([toMarkdown(doc)], { type: 'text/markdown;charset=utf-8' }), `${safeName(doc.title)}.md`)
}

// Word에서 바로 열리는 문서(.doc, HTML 형식)
export function downloadWord(doc) {
  const html = toHtml(doc).replace('<html lang="ko">', '<html lang="ko" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">')
  save(new Blob(['\ufeff', html], { type: 'application/msword' }), `${safeName(doc.title)}.doc`)
}

// PDF: 인쇄 창에서 'PDF로 저장'
export function printPdf(doc) {
  const frame = document.createElement('iframe')
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'
  document.body.appendChild(frame)
  const w = frame.contentWindow
  w.document.open()
  w.document.write(toHtml(doc))
  w.document.close()
  setTimeout(() => {
    w.focus()
    w.print()
    setTimeout(() => frame.remove(), 1000)
  }, 200)
}
