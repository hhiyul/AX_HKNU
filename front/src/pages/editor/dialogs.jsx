// 문서 작성 중에 뜨는 창: 수정안 비교 · 제품 정보 변경 · 구성 제품 추가 · 구성·제품 변경
import { useState } from 'react'
import { Button, won } from '../../ui/kit.jsx'
import { Modal } from '../../ui/overlay.jsx'
import { optionName } from './lib.js'

// '?' 도움말: 마우스를 올리거나 초점을 주면 설명이 뜬다
export function Help({ title, body, label }) {
  const [open, setOpen] = useState(false)
  return (
    <span className="ed-help" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className={`ed-help__q ${open ? 'is-on' : ''}`}
        aria-label={`${label} 도움말`}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
      >
        ?
      </button>
      {open && (
        <span className="ed-help__pop" role="tooltip">
          <span className="t-14m">{title}</span>
          <span className="t-13r">{body}</span>
        </span>
      )}
    </span>
  )
}

export function CompareDialog({ code, intro, before, after, onClose, onApply }) {
  return (
    <Modal title="기존 글과 수정안을 비교하세요." onClose={onClose} width={960} className="ed-modal">
      <p className="t-16r ed-modal__sub">{code}</p>
      <div className="ed-compare">
        <div className="ed-box">
          <p className="t-18s">현재 작성 상태</p>
          {before ? (
            <p className="t-14p ed-pre">{before}</p>
          ) : (
            <p className="t-14p ed-pre">
              {intro
                ? '아직 작성한 소개글이 없어요.\nAI 제안을 확인하고 첫 소개글로 반영할 수 있어요.'
                : '아직 작성한 글이 없어요.\nAI 제안을 확인하고 첫 글로 반영할 수 있어요.'}
            </p>
          )}
        </div>
        <div className="ed-box">
          <p className="t-18s ed-row8 ed-row8--c">
            AI 수정안 <Help label="AI 수정안" title="수정안 반영" body="반영 후 직접 수정·저장·검토할 수 있어요." />
          </p>
          <p className="t-14p ed-pre">{after || '기록된 내용이 부족해 수정안을 만들지 못했어요. 내용을 조금 적은 뒤 다시 요청해 주세요.'}</p>
        </div>
      </div>
      <div className="ed-modal__actions">
        <Button variant="ghost" onClick={onClose}>
          취소
        </Button>
        <Button variant="primary" disabled={!after} onClick={onApply}>
          확인하고 반영
        </Button>
      </div>
    </Modal>
  )
}

export function SourceChangeDialog({ change, onClose, onKeep, onFix }) {
  const { item, product, option } = change
  return (
    <Modal title="문서 수정이 필요해요." onClose={onClose} width={800} className="ed-modal">
      <p className="t-16r ed-modal__sub">
        {product.name} · {optionName(option)} 옵션 판매가
      </p>
      <div className="ed-compare ed-compare--16">
        <div className="ed-box">
          <p className="t-14r">문서에 남아 있는 금액</p>
          <p className="t-20s">{won(item.price)}</p>
        </div>
        <div className="ed-box">
          <p className="t-14r">현재 제품 정보</p>
          <p className="t-20s">{won(option.price)}</p>
        </div>
      </div>
      <p className="t-14r">제품 정보가 바뀌었어요. 변경 내용을 확인하고 문서를 수정해주세요.</p>
      <div className="ed-modal__actions ed-modal__actions--12">
        <Button onClick={onKeep}>현재 문서 유지</Button>
        <Button variant="primary" onClick={onFix}>
          변경 확인 후 문서로
        </Button>
      </div>
    </Modal>
  )
}

// 구성 제품 추가: 문서에 연결된 제품의 옵션 중 고르기
export function AddItemDialog({ products, onClose, onPick }) {
  const list = products.flatMap((p) => (p.options || []).map((o) => ({ p, o })))
  return (
    <Modal title="구성 제품 추가" onClose={onClose} width={560} className="ed-modal">
      {list.length === 0 ? (
        <p className="t-14p c-secondary">등록 완료된 제품이 없어요. 제품 관리에서 제품을 먼저 등록해 주세요.</p>
      ) : (
        <div className="ed-pick">
          {list.map(({ p, o }) => (
            <button key={o.id} type="button" className="ed-pick__row" onClick={() => onPick(p, o)}>
              <span className="t-16r">
                {p.category || p.name} · {optionName(o)}
              </span>
              <span className="t-14r c-secondary">기본 판매가 {won(o.price)}</span>
            </button>
          ))}
        </div>
      )}
    </Modal>
  )
}

const FLOWS = [
  {
    kind: 'funding',
    title: '제품 중심',
    body: '사진과 특징부터 보여주고, 규격과 옵션을 명확하게 안내해요.',
    flow: '대표 사진 → 특징·사용 → 규격·옵션 → 제작자 이야기',
  },
  {
    kind: 'story',
    title: '스토리 중심',
    body: '만들게 된 배경과 작가의 과정으로 시작해, 제품의 가치를 전해요.',
    flow: '만든 배경 → 작가·과정 → 제품 가치 → 옵션·배송',
  },
]

const sizesShort = (p) => (p.sizes || []).map((s) => s.split(' ')[0]).filter((s) => s !== '단일')

// 구성·제품 변경 (펀딩) / 참고 제품 (사업계획서)
export function ConfigDialog({ doc, products, onClose, onSave }) {
  const funding = doc.kind === 'funding' || doc.kind === 'story'
  const [ids, setIds] = useState(doc.productIds || [])
  const [kind, setKind] = useState(doc.kind)
  const ready = products.filter((p) => p.status === 'registered')
  const drafts = products.filter((p) => p.status !== 'registered')
  const toggle = (id) => setIds((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]))
  return (
    <Modal title={funding ? '제품과 소개 흐름을 선택하세요' : '문서에 활용할 제품을 선택하세요'} onClose={onClose} width={880} className="ed-modal">
      <p className="t-16r ed-modal__sub">
        {funding ? '펀딩 상세페이지' : '사업계획서'} · 제품 {ids.length}개 선택됨
      </p>
      <div className="ed-prods">
        {ready.map((p) => {
          const on = ids.includes(p.id)
          const spec = [(p.colors || []).join('·'), sizesShort(p).join('·')].filter(Boolean).join(' / ')
          return (
            <button key={p.id} type="button" aria-pressed={on} className={`ed-prod ${on ? 'is-on' : ''}`} onClick={() => toggle(p.id)}>
              <span className="t-16s">{p.name}</span>
              <span className="t-14r c-secondary">등록 완료{spec ? ` · ${spec}` : ''}</span>
              <span className="t-14r c-secondary">기본 판매가 {won(p.price)}</span>
            </button>
          )
        })}
        {drafts.map((p) => (
          <div key={p.id} className="ed-prod is-off" aria-disabled="true">
            <span className="t-16s">{p.name}</span>
            <span className="t-14r c-secondary">가격·소재 정보 입력 중</span>
            <span className="t-14r c-tertiary">입력 완료 후 선택 가능</span>
          </div>
        ))}
      </div>
      {funding && (
        <>
          <div>
            <p className="t-16s">어떤 흐름으로 소개할까요?</p>
            <p className="t-14r c-secondary" style={{ marginTop: 8 }}>
              같은 제품 정보를 가져와 글과 사진의 순서를 다르게 구성해요. 작성한 내용은 유지하고 나중에 바꿀 수 있어요.
            </p>
          </div>
          <div className="ed-compare ed-compare--16">
            {FLOWS.map((f) => (
              <button key={f.kind} type="button" aria-pressed={kind === f.kind} className={`ed-prod ${kind === f.kind ? 'is-on' : ''}`} onClick={() => setKind(f.kind)}>
                <span className="t-16s">{f.title}</span>
                <span className="t-14r">{f.body}</span>
                <span className="t-14r c-secondary">{f.flow}</span>
              </button>
            ))}
          </div>
          <p className="t-14r c-secondary">두 흐름 모두 같은 제품 정보와 검토 기준을 사용해요.</p>
        </>
      )}
      <div className="ed-modal__actions ed-modal__actions--12">
        <Button onClick={onClose}>취소</Button>
        <Button variant="primary" disabled={!ids.length} onClick={() => onSave({ productIds: ids, kind })}>
          {funding ? '선택한 구성으로 저장' : '선택한 제품으로 저장'}
        </Button>
      </div>
    </Modal>
  )
}
