// 정산 계산과 입력값 다루기
import { won, dot } from '../../ui/kit.jsx'

export const MINUS = '−'

export const received = (e) => (e.deposits || []).reduce((s, d) => s + (Number(d.amount) || 0), 0)
export const remaining = (e) => Math.max(0, (Number(e.amount) || 0) - received(e))

// 목록 위 요약: 받은 금액 = 입금 합 + 기타 수입, 지출 합, 아직 받을 금액 = 판매금액 - 입금
export function summarize(list) {
  let got = 0
  let spent = 0
  let due = 0
  for (const e of list) {
    if (e.type === 'sale') {
      got += received(e)
      due += remaining(e)
    } else if (e.type === 'income') got += Number(e.amount) || 0
    else if (e.type === 'expense') spent += Number(e.amount) || 0
  }
  return { got, spent, due }
}

export const saleOption = (e) => [e.optionLabel, e.quantity ? `${e.quantity}개` : ''].filter(Boolean).join(' · ')

// '20,000' '20000원' → 20000, 숫자가 아니면 NaN
export function parseAmount(text) {
  const s = String(text ?? '').replace(/[,\s원]/g, '')
  return /^\d+$/.test(s) ? Number(s) : NaN
}

export const amountText = (n) => (n ? Number(n).toLocaleString('ko-KR') : '')

// '2026.12.04' '2026-12-4' → '2026-12-04', 잘못되면 null
export function parseDate(text) {
  const m = String(text ?? '').trim().match(/^(\d{4})\s*[.\-/]\s*(\d{1,2})\s*[.\-/]\s*(\d{1,2})\.?$/)
  if (!m) return null
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const x = new Date(y, mo - 1, d)
  if (x.getFullYear() !== y || x.getMonth() !== mo - 1 || x.getDate() !== d) return null
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

export { won, dot }
