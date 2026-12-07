// 단계 입력 항목: 글 · 표 · 리워드 구성
import { useId, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button, Select, won, num } from '../../ui/kit.jsx'
import { digits, rewardPrice } from './lib.js'

// Figma 라벨: '리워드명(필수)', 선택 단계는 '제작 과정(선택)'
export function labelOf(f, optionalStep) {
  if (f.required) return `${f.label}(필수)`
  if (optionalStep && (f.type === 'text' || f.type === 'textarea')) return `${f.label}(선택)`
  return f.label
}

export function TextField({ field, label, value, onChange, error, small }) {
  const id = useId()
  const money = field.money
  const shown = money ? (value === '' || value == null ? '' : `${num(value)}원`) : (value ?? '')
  const props = {
    id,
    className: `ed-input ${small ? 'ed-input--sm' : ''}`,
    value: shown,
    placeholder: field.placeholder,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error || field.hint ? `${id}-h` : undefined,
    onChange: (e) => onChange(money ? digits(e.target.value) : e.target.value),
  }
  return (
    <div className="ed-field">
      <label className={small ? 'ed-label ed-label--sm' : 'ed-label'} htmlFor={id}>
        {label}
      </label>
      {field.type === 'textarea' ? <textarea rows={3} {...props} className={`${props.className} ed-textarea`} /> : <input {...props} />}
      {error ? (
        <p id={`${id}-h`} className="ed-error" role="alert">
          {error}
        </p>
      ) : (
        field.hint && (
          <p id={`${id}-h`} className="ed-hint">
            {field.hint}
          </p>
        )
      )}
    </div>
  )
}

// 표 칸 하나: 금액·단위·선택·글
function Cell({ col, row, onChange, label }) {
  if (col.computed) return <div className="ed-cell ed-cell--read">{won(col.computed(row))}</div>
  const v = row[col.key]
  if (col.select)
    return (
      <Select className="ed-cell" aria-label={label} value={v || col.select[0]} options={col.select} onChange={(e) => onChange(e.target.value)} />
    )
  if (col.money || col.unit) {
    const suffix = col.money ? '원' : col.unit
    return (
      <input
        className="ed-cell"
        aria-label={label}
        placeholder={col.placeholder}
        value={v === '' || v == null ? '' : `${num(v)}${suffix}`}
        onChange={(e) => onChange(digits(e.target.value))}
      />
    )
  }
  return <input className="ed-cell" aria-label={label} placeholder={col.placeholder} value={v ?? ''} onChange={(e) => onChange(e.target.value)} />
}

export function TableField({ field, value, onChange }) {
  const rows = Array.isArray(value) && value.length ? value : (field.defaults || []).map((item, i) => ({ id: `r${i}`, item }))
  const [first, ...rest] = field.columns
  const set = (i, key, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [key]: v } : r)))
  return (
    <div className="ed-table" role="table" aria-label={field.label}>
      <div className="ed-tr ed-tr--head" role="row">
        <span className="ed-td1" role="columnheader">
          {first.label}
        </span>
        {rest.map((c, k) => (
          <span key={c.key} className={`ed-td ed-td--${k}`} role="columnheader">
            {c.label}
          </span>
        ))}
      </div>
      {rows.map((r, i) => (
        <div className="ed-tr" role="row" key={r.id || i}>
          <span className="ed-td1 t-16r" role="cell">
            {r.item}
          </span>
          {rest.map((c, k) => (
            <span key={c.key} className={`ed-td ed-td--${k}`} role="cell">
              <Cell col={c} row={r} label={`${r.item} ${c.label}`} onChange={(v) => set(i, c.key, v)} />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

// 리워드 하나 (리워드명 · 구성 제품 표 · 할인 · 제공 수량 · 계산)
export function RewardBlock({ reward, onChange, onAddItem, errors = {}, onRemove }) {
  const r = reward || {}
  const set = (k, v) => onChange({ ...r, [k]: v })
  const items = r.items || []
  const setItem = (i, k, v) => set('items', items.map((it, j) => (j === i ? { ...it, [k]: v } : it)))
  const { base, off, final } = rewardPrice(r)
  const type = r.discountType || '할인율'
  return (
    <div className="ed-reward">
      <TextField field={{ key: 'name', type: 'text' }} label="리워드명(필수)" value={r.name} error={errors.name} onChange={(v) => set('name', v)} />
      <div className="ed-table" role="table" aria-label="구성 제품">
        <div className="ed-tr ed-tr--head" role="row">
          <span className="ed-td1" role="columnheader">
            제품·옵션
          </span>
          <span className="ed-td ed-td--0" role="columnheader">
            기본 판매가
          </span>
          <span className="ed-td ed-td--1" role="columnheader">
            포함 수량
          </span>
          <span className="ed-td ed-td--2" role="columnheader">
            기본가 합계
          </span>
          <span className="ed-td-x" />
        </div>
        {items.map((it, i) => (
          <div className="ed-tr" role="row" key={it.id}>
            <span className="ed-td1 t-16r" role="cell">
              {it.label}
            </span>
            <span className="ed-td ed-td--0" role="cell">
              <input
                className="ed-cell"
                aria-label={`${it.label} 기본 판매가`}
                value={it.price === '' || it.price == null ? '' : `${num(it.price)}원`}
                onChange={(e) => setItem(i, 'price', digits(e.target.value))}
              />
            </span>
            <span className="ed-td ed-td--1" role="cell">
              <input
                className="ed-cell"
                aria-label={`${it.label} 포함 수량`}
                value={it.qty === '' || it.qty == null ? '' : `${num(it.qty)}개`}
                onChange={(e) => setItem(i, 'qty', digits(e.target.value))}
              />
            </span>
            <span className="ed-td ed-td--2" role="cell">
              <div className="ed-cell ed-cell--read">{won((Number(it.price) || 0) * (Number(it.qty) || 0))}</div>
            </span>
            <span className="ed-td-x">
              <button
                type="button"
                className="hf-icon-btn"
                aria-label={`${it.label} 빼기`}
                title="구성 제품 빼기"
                onClick={() => set('items', items.filter((_, j) => j !== i))}
              >
                <Trash2 size={18} aria-hidden />
              </button>
            </span>
          </div>
        ))}
      </div>
      {errors.items && (
        <p className="ed-error" role="alert">
          {errors.items}
        </p>
      )}
      <div>
        <Button onClick={onAddItem}>구성 제품 추가</Button>
      </div>
      <div className="ed-price-row">
        <div className="ed-field">
          <span className="ed-label">할인 방식</span>
          <Select
            className="ed-input"
            aria-label="할인 방식"
            value={type}
            options={['할인율', '할인 금액']}
            onChange={(e) => onChange({ ...r, discountType: e.target.value, discount: '' })}
          />
        </div>
        <TextField
          field={{ key: 'discount', type: 'text', money: type === '할인 금액', placeholder: type === '할인율' ? '0%' : '0원' }}
          label={type}
          value={type === '할인율' ? r.discount : digits(r.discount)}
          onChange={(v) => set('discount', type === '할인율' ? (String(v).replace(/[^\d]/g, '') ? `${String(v).replace(/[^\d]/g, '')}%` : '') : v)}
        />
        <TextField field={{ key: 'quantity', type: 'text' }} label="제공 수량(필수)" value={r.quantity} error={errors.quantity} onChange={(v) => set('quantity', v)} />
      </div>
      <div className="ed-calc">
        <p className="t-16r">
          기본가 합계 {won(base)} − 할인 {won(off)}
        </p>
        <p className="ed-calc__final">최종 펀딩 가격 {won(final)}</p>
        <p className="t-14r">제품의 기본 판매가는 유지하고 이 리워드에만 적용해요.</p>
      </div>
      {onRemove && (
        <div>
          <Button onClick={onRemove}>리워드 삭제</Button>
        </div>
      )}
    </div>
  )
}

// 금액 요약 (사업계획서 수익·비용)
export function FinanceSummary({ value }) {
  const rev = (value?.revenue || []).reduce((a, r) => a + (Number(r.price) || 0) * (Number(r.qty) || 0), 0)
  const cost = (value?.costs || []).reduce((a, r) => a + (Number(r.cost) || 0), 0)
  return (
    <div className="ed-calc">
      <p className="t-18s">예상 매출 {won(rev)}</p>
      <p className="t-16r">예상 비용 {won(cost)}</p>
      <p className="t-14r">기간: 현재 프로젝트 / 판매가 × 수량 = 예상 매출 · 순이익과 달라요.</p>
    </div>
  )
}

export function useToggle(init = false) {
  const [v, set] = useState(init)
  return [v, () => set((x) => !x), set]
}
