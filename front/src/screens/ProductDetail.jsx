// HF-PRD-10 상세 확인 · HF-PRD-10B 칠보 미니 참 · HF-PRD-11 제작 수량 기록 · HF-PRD-12 판매 기록
// HF-PRD-13 재고 조정 · HF-PRD-14 수량 변동 이력 · HF-PRD-10E 제품 정보 수정 · HF-EX-1 사진 선택 · HF-EX-2 옵션 추가
import { useState } from 'react'
import productPhoto from '../assets/product-bracelet.png'
import Shell from '../components/Shell.jsx'
import {
  Button, Choice, ChoiceGroup, Dialog, Field, FormLayout, MetricCard, Page, Photo, Section, Toast,
} from '../components/ui.jsx'
import { brand, products, project } from '../data/sample.js'
import { go, paths } from '../router.js'

const OPTIONS = [
  { option: '레드 / S', made: 30, sold: 6, stock: 24, min: 5, cost: 12000, price: 30000, basis: '기본 금액 적용' },
  { option: '레드 / M', made: 20, sold: 4, stock: 16, min: 5, cost: 13000, price: 35000, basis: '개별 금액' },
  { option: '블루 / S', made: 30, sold: 5, stock: 25, min: 5, cost: 12000, price: 30000, basis: '기본 금액 적용' },
  { option: '블루 / M', made: 20, sold: 5, stock: 15, min: 5, cost: 13000, price: 35000, basis: '개별 금액' },
]

const won = (n) => `${Number(n || 0).toLocaleString('ko-KR')}원`
const digits = (v) => v.replace(/\D/g, '')

function ProductionDialog({ onClose, onSave }) {
  const [qty, setQty] = useState(['10', '0', '0', '0'])
  const set = (i) => (e) => setQty(qty.map((q, j) => (j === i ? digits(e.target.value) : q)))
  const added = qty.reduce((s, q) => s + Number(q || 0), 0)
  return (
    <Dialog title="제작 수량 기록" size="large" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" onClick={onSave}>제작 기록 저장</Button></>}>
      <p className="t-ui">칠보 컬러 팔찌 · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="rec-date" label="제작일 · 필수" defaultValue="2026.11.25" />
        <Field id="rec-memo" label="제작 메모 · 선택" defaultValue="공방 제작 완료" />
        <Field id="rec-product" label="대상 제품" defaultValue="칠보 컬러 팔찌" readOnly />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span style={{ width: 352 }}>옵션</span><span className="grow">현재 재고</span>
          <span className="grow">추가 제작 수량</span><span className="grow">변경 후 재고</span>
        </div>
        {OPTIONS.map((o, i) => (
          <div key={o.option} className="record-table__row t-control">
            <span style={{ width: 352 }}>{o.option}</span>
            <span className="grow">{o.stock}개</span>
            <span className="grow"><input className="compact-input" inputMode="numeric" aria-label={`${o.option} 추가 제작 수량`} value={qty[i]} onChange={set(i)} /></span>
            <span className="grow">{o.stock + Number(qty[i] || 0)}개</span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">재고 80 → {80 + added}개 · 제작 수량 100 → {100 + added}개</p>
        <p className="t-ui">판매량과 정산은 변경되지 않습니다.</p>
      </div>
      <p className="t-ui">실제로 제작이 완료된 수량을 입력하세요. 제작 예정량은 기록하지 않습니다.</p>
    </Dialog>
  )
}

function SaleDialog({ onClose, onSave }) {
  const [qty, setQty] = useState(['5', '0', '0', '0'])
  const [paid, setPaid] = useState('0')
  const set = (i) => (e) => setQty(qty.map((q, j) => (j === i ? digits(e.target.value) : q)))
  const count = qty.reduce((s, q) => s + Number(q || 0), 0)
  const amount = OPTIONS.reduce((s, o, i) => s + o.price * Number(qty[i] || 0), 0)
  const over = OPTIONS.some((o, i) => Number(qty[i] || 0) > o.stock)
  const unpaid = Math.max(amount - Number(paid || 0), 0)
  return (
    <Dialog title="판매 기록" size="large" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" disabled={over || !count} onClick={onSave}>판매 기록 저장</Button></>}>
      <p className="t-ui">칠보 컬러 팔찌 · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="sale-date" label="판매일 · 필수" defaultValue="2026.11.25" />
        <Field id="sale-client" label="거래처 · 선택" defaultValue="직접 판매" />
        <Field id="sale-memo" label="거래 메모 · 선택" defaultValue="오프라인 판매" />
      </div>
      <div className="field-row">
        <Field id="sale-paid" label="입금액 (원)" inputMode="numeric" value={Number(paid).toLocaleString('ko-KR')}
          onChange={(e) => setPaid(digits(e.target.value) || '0')} />
        <Field id="sale-paid-date" label="입금일" placeholder="입금액이 있을 때 입력" />
        <Field id="sale-paid-state" label="입금 상태" value={Number(paid) >= amount && amount ? '입금 완료 · 자동 구분' : '미입금 · 자동 구분'} readOnly />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span className="grow">옵션</span><span style={{ width: 112 }}>현재 재고</span><span style={{ width: 112 }}>판매 수량</span>
          <span style={{ width: 144 }}>실제 단가</span><span style={{ width: 144 }}>판매 금액</span><span style={{ width: 128 }}>변경 후 재고</span>
        </div>
        {OPTIONS.map((o, i) => (
          <div key={o.option} className="record-table__row t-control">
            <span className="grow">{o.option}</span>
            <span style={{ width: 112 }}>{o.stock}개</span>
            <span style={{ width: 112 }}><input className="compact-input" inputMode="numeric" aria-label={`${o.option} 판매 수량`} value={qty[i]} onChange={set(i)} /></span>
            <span style={{ width: 144 }}><input className="compact-input" aria-label={`${o.option} 실제 단가`} defaultValue={won(o.price)} /></span>
            <span style={{ width: 144 }}>{won(o.price * Number(qty[i] || 0))}</span>
            <span style={{ width: 128 }}>{o.stock - Number(qty[i] || 0)}개</span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">판매 {count}개 · 판매 금액 {won(amount)} · 재고 80 → {80 - count}개</p>
        <p className="t-ui">입금 {won(paid)} · 미입금 {won(unpaid)} / 같은 판매 기록으로 재고와 정산에 연결합니다.</p>
      </div>
      <p className="t-ui">{over ? '판매 수량이 현재 재고보다 많아요. 수량을 확인해주세요.' : '판매 수량은 현재 재고 이하로 입력하세요. 입금액이 있으면 입금일도 입력해주세요.'}</p>
    </Dialog>
  )
}

function AdjustDialog({ onClose, onSave }) {
  const [qty, setQty] = useState(['2', '0', '0', '0'])
  const [direction, setDirection] = useState(['감소'])
  const set = (i) => (e) => setQty(qty.map((q, j) => (j === i ? digits(e.target.value) : q)))
  const sign = direction[0] === '감소' ? -1 : 1
  const total = qty.reduce((s, q) => s + Number(q || 0), 0)
  return (
    <Dialog title="재고 조정" size="large" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" disabled={!total} onClick={onSave}>조정 기록 저장</Button></>}>
      <p className="t-ui">칠보 컬러 팔찌 · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="adj-date" label="조정일 · 필수" defaultValue="2026.11.25" />
        <ChoiceGroup label="증감 방향 · 필수" options={['감소', '증가']} value={direction} onChange={setDirection} multiple={false} />
        <Field id="adj-reason" label="조정 사유 · 필수" defaultValue="불량" />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span style={{ width: 352 }}>옵션</span><span className="grow">현재 재고</span>
          <span className="grow">{direction[0]} 수량</span><span className="grow">변경 후 재고</span>
        </div>
        {OPTIONS.map((o, i) => (
          <div key={o.option} className="record-table__row t-control">
            <span style={{ width: 352 }}>{o.option}</span>
            <span className="grow">{o.stock}개</span>
            <span className="grow"><input className="compact-input" inputMode="numeric" aria-label={`${o.option} ${direction[0]} 수량`} value={qty[i]} onChange={set(i)} /></span>
            <span className="grow">{o.stock + sign * Number(qty[i] || 0)}개</span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">불량 {total}개 {direction[0]} · 재고 80 → {80 + sign * total}개</p>
        <p className="t-ui">판매량·매출·입금은 바뀌지 않습니다. 환불·판매 취소는 별도 기록이 필요합니다.</p>
      </div>
      <p className="t-ui">조정 수량과 사유를 확인해주세요. 기록은 변동 이력에 남습니다.</p>
    </Dialog>
  )
}

function OptionTable({ readOnly = true }) {
  return (
    <div className="table">
      <div className="table__head t-ui">
        <span style={{ width: 200 }}>옵션</span><span className="table__grow">제작 수량</span>
        <span className="table__grow">누적 판매량</span><span className="table__grow">현재 재고</span><span className="table__grow">보충 기준</span>
      </div>
      {OPTIONS.map((o) => (
        <div key={o.option} className="table__row table__row--input">
          <span className="t-control" style={{ width: 200 }}>{o.option}</span>
          {[o.made, o.sold, o.stock, o.min].map((v, i) => (
            <output key={i} className={`table__grow compact-input${readOnly ? ' compact-input--readonly' : ''}`}>{v}</output>
          ))}
        </div>
      ))}
    </div>
  )
}

function PriceTable() {
  return (
    <div className="table">
      <div className="table__head t-ui">
        <span className="table__grow">옵션</span><span className="table__grow">제작원가</span>
        <span className="table__grow">판매가</span><span style={{ width: 168 }}>금액 기준</span>
      </div>
      {OPTIONS.map((o) => (
        <div key={o.option} className="table__row table__row--input">
          <span className="table__grow t-control">{o.option}</span>
          <output className="table__grow compact-input">{won(o.cost)}</output>
          <output className="table__grow compact-input">{won(o.price)}</output>
          <span className="t-ui" style={{ width: 168 }}>{o.basis}</span>
        </div>
      ))}
    </div>
  )
}

// ── HF-PRD-10 / 10B 상세 ───────────────────────────────
function Detail({ product, dialog }) {
  const [open, setOpen] = useState(dialog)
  const [toast, setToast] = useState('')
  const save = () => { setOpen(null); setToast('기록을 저장했어요.') }

  if (product.id === 'p2') {
    return (
      <Page title={product.name} subtitle={`${brand.name} · ${project.name} · 등록 완료`}
        actions={<Button href={paths.products}>돌아가기</Button>}>
        <div className="cols-3">
          <MetricCard label="오늘 판매량" value={`${product.today}개`} />
          <MetricCard label="누적 판매량" value={`${product.total}개`} />
          <MetricCard label="현재 재고" value={`${product.stock}개`} />
        </div>
        <div className="notice">
          <p className="t-heading">재고를 보충해 주세요</p>
          <p className="t-control">현재 재고 {product.stock}개 · 보충 기준 {product.restock}개</p>
        </div>
      </Page>
    )
  }

  return (
    <>
      <Page title={product.name} subtitle={`${brand.name} · ${project.name} · 등록 완료`}
        footer={{
          note: '수량 변경은 제작·판매·재고 조정으로 기록합니다.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={paths.products}>제품 목록</Button>
              <Button href={paths.productEdit(product.id)}>제품 정보 수정</Button>
              <Button href={paths.chat}>AI에서 활용하기</Button>
            </div>
          ),
        }}>
        <div className="stack-16">
          <div className="cols-3">
            <MetricCard label="오늘 판매량" value="0개" note="오늘 날짜의 판매 기록" />
            <MetricCard label="누적 판매량" value="20개" note="기존 판매 + 이후 판매 기록" />
            <MetricCard label="현재 재고" value="80개" note="제작 100 − 판매 20 + 조정 0" />
          </div>
          <div className="btn-row">
            <Button onClick={() => setOpen('production')}>제작 수량 기록</Button>
            <Button tone="ink" onClick={() => setOpen('sale')}>판매 기록</Button>
            <Button onClick={() => setOpen('adjust')}>재고 조정</Button>
            <Button href={paths.productHistory(product.id)}>변동 이력 보기</Button>
          </div>
          <p className="t-ui">제품별 수량은 옵션별 기록을 합산합니다. 반품·불량·증정은 재고 조정에 사유를 남겨주세요.</p>
        </div>
        <Section title="옵션별 수량"><OptionTable /></Section>
        <FormLayout aside={
          <div className="card">
            <p className="t-row-title">프로젝트 목적</p>
            <p className="t-control">{project.purposes.join(' · ')}</p>
            <p className="t-ui">연결된 문서·할 일 없음</p>
          </div>
        }>
          <div className="row row--top">
            <Photo src={productPhoto} width={240} />
            <Photo src={productPhoto} meta="상세 이미지" width={240} />
          </div>
          <Section title="제품 정보">
            {[
              ['제작 의도', '일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.'],
              ['소재', '칠보 장식 · 은 체인'],
              ['제작 과정', '도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장'],
              ['컬러·크기', '레드·블루 / S: 둘레 16cm, M: 둘레 18cm'],
            ].map(([k, v]) => <p key={k} className="t-control">{k}<br />{v}</p>)}
          </Section>
        </FormLayout>
        <Section title="옵션별 가격"><PriceTable /></Section>
      </Page>
      {open === 'production' && <ProductionDialog onClose={() => setOpen(null)} onSave={save} />}
      {open === 'sale' && <SaleDialog onClose={() => setOpen(null)} onSave={save} />}
      {open === 'adjust' && <AdjustDialog onClose={() => setOpen(null)} onSave={save} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}

// ── HF-PRD-14 수량 변동 이력 ─────────────────────────────
const HISTORY = [
  { date: '2026.11.25', type: '판매', option: '레드 / S', delta: '−5개', after: '75개', note: '판매 5개 · 150,000원 · 미입금 · S-1125-01' },
]

function History({ product }) {
  const [type, setType] = useState('전체')
  const rows = HISTORY.filter((h) => type === '전체' || h.type === type)
  return (
    <Page title={`${product.name} · 변동 이력`} subtitle="수량이 바뀐 근거와 연결된 판매·정산 기록을 확인하세요."
      footer={{
        note: '수량 변동 이력 · 같은 제품의 기록',
        children: (
          <div className="btn-row btn-row--tight">
            <Button href={paths.product(product.id)}>제품 정보로 돌아가기</Button>
            <Button href={paths.home}>프로젝트 홈</Button>
          </div>
        ),
      }}>
      <div className="cols-3">
        <MetricCard label="오늘 판매량" value="5개" note="판매일 기준" />
        <MetricCard label="누적 판매량" value="25개" note="기존 판매 + 이후 기록" />
        <MetricCard label="현재 재고" value="75개" note="제작 − 판매 + 조정" />
      </div>
      <div className="choice-row choice-row--bar choice-row--end">
        {['전체', '제작', '판매', '조정'].map((t) => <Choice key={t} selected={type === t} onClick={() => setType(t)}>{t}</Choice>)}
        <Field id="history-option" label="옵션" defaultValue="전체 옵션" className="w-200" />
      </div>
      <div className="stack-16">
        <div className="table">
          <div className="table__head t-ui">
            <span style={{ width: 120 }}>날짜</span><span style={{ width: 92 }}>유형</span><span style={{ width: 144 }}>옵션</span>
            <span style={{ width: 78 }}>증감</span><span style={{ width: 84 }}>반영 후 재고</span><span className="table__grow">기록 내용</span>
          </div>
          {rows.length ? rows.map((h) => (
            <div key={h.note} className="table__row table__row--boxed t-ui">
              <span style={{ width: 120 }}>{h.date}</span><span style={{ width: 92 }}>{h.type}</span><span style={{ width: 144 }}>{h.option}</span>
              <span style={{ width: 78 }}>{h.delta}</span><span style={{ width: 84 }}>{h.after}</span><span className="table__grow">{h.note}</span>
            </div>
          )) : <p className="t-ui table__empty">이 유형의 기록이 없어요.</p>}
        </div>
        <p className="t-ui">기초 수량 기준: 2026.11.25 · 제작 100개 / 기존 누적 판매 20개 / 재고 80개<br />기존 누적 판매는 오늘 판매량과 신규 정산에 다시 반영하지 않습니다.</p>
      </div>
      <div className="card card--muted">
        <p className="t-section">연결된 판매·정산 기록</p>
        <p className="t-control">판매 S-1125-01 ↔ 정산 A-1125-01<br />판매일 2026.11.25 · 판매 수량 5개 · 단가 30,000원 · 판매 금액 150,000원<br />입금 0원 · 미입금 150,000원 · 입금이 추가돼도 판매 수량은 다시 차감하지 않습니다.</p>
      </div>
      <p className="t-ui">기록을 잘못 남겼나요? 수량을 직접 덮어쓰지 않고 원기록을 남긴 채 정정해야 합니다.<br />판매 취소와 환불은 재고 조정만으로 처리되지 않습니다.</p>
    </Page>
  )
}

// ── HF-PRD-10E 제품 정보 수정 + EX-1 / EX-2 ─────────────
function Edit({ product }) {
  const [dialog, setDialog] = useState(null)
  const [basis, setBasis] = useState(['실제 기록'])
  const [toast, setToast] = useState('')
  return (
    <>
      <Page title={`${product.name} · 제품 정보 수정`} subtitle="설명·사진·가격을 수정합니다. 재고 수량은 개별 기록으로 관리합니다."
        footer={{
          note: '기존 제품 정보를 수정합니다. 수량 이력은 유지됩니다.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={paths.product(product.id)}>취소</Button>
              <Button tone="blue" onClick={() => { setToast('변경 사항을 저장했어요.'); setTimeout(() => go(paths.product(product.id)), 800) }}>변경 사항 저장</Button>
            </div>
          ),
        }}>
        <Section title="제품 기본 정보">
          <div className="field-row">
            <Field id="edit-name" label="제품명 · 필수" defaultValue={product.name} />
            <Field id="edit-material" label="소재 · 필수" defaultValue="칠보 장식 · 은 체인" />
          </div>
          <Field id="edit-intent" multiline label="제작 의도 · 필수" defaultValue="일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다." />
          <Field id="edit-process" label="제작 과정 · 필수" defaultValue="도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장" />
          <div className="row">
            <Photo src={productPhoto} />
            <Button onClick={() => setDialog('photo')}>사진 추가·순서 변경</Button>
          </div>
        </Section>
        <Section title="기본 가격과 옵션별 적용">
          <div className="field-row">
            <Field id="edit-cost" label="기본 제작원가 (원)" inputMode="numeric" defaultValue="12,000" />
            <Field id="edit-price" label="기본 판매가 (원)" inputMode="numeric" defaultValue="30,000" />
          </div>
          <p className="t-ui">기본 금액 적용: 레드/S · 블루/S / 개별 금액: 레드/M · 블루/M 35,000원<br />기본 가격을 바꾸면 기본 금액 적용 옵션만 변경됩니다. 기존 판매 금액은 유지됩니다.</p>
          <div className="choice-row">
            {['실제 기록', '예상 가격'].map((b) => <Choice key={b} selected={basis.includes(b)} onClick={() => setBasis([b])}>{b}</Choice>)}
          </div>
          <div className="btn-row"><Button onClick={() => setDialog('option')}>옵션 추가</Button></div>
        </Section>
      </Page>
      {dialog === 'photo' && (
        <Dialog title="제품 사진 선택" onClose={() => setDialog(null)}
          actions={<><Button size={44} onClick={() => setDialog(null)}>취소</Button><Button size={44} tone="ink" onClick={() => setDialog(null)}>사진 추가</Button></>}>
          <p className="t-control">제품에 추가할 사진을 선택하세요.</p>
          <div className="field-row">
            <Photo src={productPhoto} width="auto" />
            <Photo src={productPhoto} meta="상세 이미지" width="auto" />
          </div>
        </Dialog>
      )}
      {dialog === 'option' && (
        <Dialog title="옵션 추가" onClose={() => setDialog(null)}
          actions={<><Button size={44} onClick={() => setDialog(null)}>취소</Button><Button size={44} tone="ink" onClick={() => setDialog(null)}>옵션 추가</Button></>}>
          <Field id="opt-kind" label="옵션 구분" defaultValue="컬러" />
          <Field id="opt-value" label="옵션 값" defaultValue="그린" />
          <p className="t-control">컬러·크기를 조합한 옵션별로 가격과 수량을 관리해요.</p>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}

export default function ProductDetail({ id, view, dialog }) {
  const product = products.find((p) => p.id === id) || products[0]
  return (
    <Shell section="products">
      {view === 'history' ? <History product={product} />
        : view === 'edit' ? <Edit product={product} />
          : <Detail key={dialog} product={product} dialog={dialog} />}
    </Shell>
  )
}
