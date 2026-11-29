// HF-PRD-06 기본 정보 / HF-PRD-07 옵션과 가격 / HF-PRD-08 수량과 등록 확인 / HF-PRD-09 필수 입력 안내
import { useState } from 'react'
import closeIcon from '../assets/icon-close.svg'
import productPhoto from '../assets/product-bracelet.png'
import Shell from '../components/Shell.jsx'
import { Button, ChoiceGroup, Field, FormLayout, InfoCard, Photo, PinnedFooter, Section } from '../components/ui.jsx'
import { project } from '../data/sample.js'
import { go, paths } from '../router.js'

const STEPS = ['기본 정보', '옵션·가격', '수량·확인']

function Steps({ current }) {
  return (
    <ol className="steps">
      {STEPS.map((title, i) => {
        const n = i + 1
        const state = n < current ? '입력 완료' : n === current ? '작성 중' : '다음 단계'
        return (
          <li key={title} className="step" aria-current={n === current ? 'step' : undefined}>
            <span className="t-row-title step__num">{n}</span>
            <span className="step__label">
              <span className="t-control">{title}</span>
              <span className="t-ui">{state}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function Heading({ title, subtitle, step }) {
  return (
    <header className="page-heading container">
      <h1 className="t-page">{title}</h1>
      <p className="t-control page-heading__sub">{subtitle}</p>
      <Steps current={step} />
    </header>
  )
}

// 필수 입력칸: 비어 있으면 진한 테두리와 안내 문구 (HF-PRD-09)
function RequiredField({ id, label, value, onChange, multiline, missing, placeholder, help }) {
  return (
    <Field id={id} label={label} multiline={multiline} value={value} onChange={onChange}
      className={missing ? 'field--missing' : undefined} placeholder={placeholder}
      aria-invalid={missing || undefined}
      help={missing ? `입력 필요 · ${label.replace(' · 필수', '')}를 적어주세요.` : help} />
  )
}

function BasicStep({ data, set }) {
  const missing = ['intent', 'process'].filter((k) => !data[k].trim())
  const names = { intent: '제작 의도', process: '제작 과정' }
  const ok = missing.length === 0 && data.name.trim() && data.material.trim()
  return (
    <>
      <Heading step={1} title="제품의 기본 정보를 기록하세요"
        subtitle={`${project.name} · ${ok ? '내용을 입력하면 작성 중인 제품으로 보관해요.' : '입력할 항목을 확인해주세요.'}`} />
      <div className="viewport">
        <div className="container stack-32">
          <FormLayout aside={
            <>
              <div className="card card--muted">
                <p className="t-row-title">제품 등록</p>
                <p className="t-ui">1 / 3 · 기본 정보</p>
                <p className="t-control">다음 단계에서 컬러·크기별 옵션과 가격을 입력해요.</p>
                <div className="divider" />
                <p className="t-ui">작성 중 · 내용 저장됨</p>
                <p className="t-control">나중에 프로젝트 홈에서 이어서 입력할 수 있어요.</p>
              </div>
              {!ok && (
                <div className="card">
                  <p className="t-row-title">입력할 정보가 남아 있어요.</p>
                  <p className="t-control">{missing.map((k) => names[k]).join(' · ')}</p>
                  <p className="t-ui c-body">입력을 마치면 다음 단계로 이동할 수 있어요.</p>
                </div>
              )}
            </>
          }>
            <div className="field">
              <p className="t-control">제품 사진 · 필수</p>
              <div className="row">
                <Photo src={productPhoto} />
                <Photo src={productPhoto} meta="상세 이미지" />
              </div>
              <div className="btn-row"><Button>사진 추가</Button></div>
            </div>
            <RequiredField id="p-name" label="제품명 · 필수" value={data.name} onChange={set('name')} missing={!data.name.trim()} />
            <RequiredField id="p-intent" multiline label="제작 의도 · 필수" value={data.intent} onChange={set('intent')}
              missing={!data.intent.trim()} placeholder="제작 의도를 입력하세요." />
            <RequiredField id="p-material" label="소재 · 필수" value={data.material} onChange={set('material')} missing={!data.material.trim()} />
            <RequiredField id="p-process" multiline label="제작 과정 · 필수" value={data.process} onChange={set('process')}
              missing={!data.process.trim()} placeholder="제작 과정을 입력하세요."
              help="순서대로 정리하면 제작 계획에 활용할 수 있어요." />
          </FormLayout>
        </div>
      </div>
      <PinnedFooter note={ok ? '작성 중 · 내용 저장됨' : `입력 필요 · ${missing.map((k) => names[k]).join('·')}`}>
        <div className="btn-row btn-row--tight">
          <Button href={paths.products}>나가기</Button>
          <Button tone="ink" disabled={!ok} onClick={() => go(`${paths.productNew}?step=2`)}>다음: 옵션·가격</Button>
        </div>
      </PinnedFooter>
    </>
  )
}

function OptionValue({ label, onRemove }) {
  return (
    <span className="option-value">
      <span className="t-control">{label}</span>
      <button type="button" className="icon-btn" aria-label={`${label} 삭제`} onClick={onRemove}>
        <img src={closeIcon} width="24" height="24" alt="" />
      </button>
    </span>
  )
}

function OptionDimension({ label, values, setValues, placeholder, addLabel }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    if (!draft.trim()) return
    setValues([...values, draft.trim()])
    setDraft('')
  }
  return (
    <div className="option-dim">
      <p className="t-control">{label}</p>
      <div className="choice-row">
        {values.map((v) => <OptionValue key={v} label={v} onRemove={() => setValues(values.filter((x) => x !== v))} />)}
      </div>
      <div className="row">
        <input className="compact-input" aria-label={placeholder} placeholder={placeholder} value={draft}
          onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} />
        <Button onClick={add}>{addLabel}</Button>
      </div>
    </div>
  )
}

function OptionStep() {
  const [basis, setBasis] = useState(['실제 기록'])
  const [colors, setColors] = useState(['레드', '블루'])
  const [sizes, setSizes] = useState(['S · 둘레 16cm', 'M · 둘레 18cm'])
  const combos = colors.flatMap((c) => sizes.map((s) => `${c} / ${s.split(' · ')[0]}`))
  return (
    <>
      <Heading step={2} title="컬러·크기별 옵션과 가격을 정리하세요"
        subtitle="칠보 컬러 팔찌 · 기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요." />
      <div className="viewport">
        <div className="container stack-32">
          <Section title="기본 가격">
            <div className="field-row">
              <Field id="p-cost" label="기본 제작원가 (원) · 필수" inputMode="numeric" defaultValue="12,000" />
              <Field id="p-price" label="기본 판매가 (원) · 필수" inputMode="numeric" defaultValue="30,000" />
              <ChoiceGroup label="가격 정보 기준 · 필수" help="제작 전이라면 예상 가격으로 기록할 수 있어요."
                options={['실제 기록', '예상값']} value={basis} onChange={setBasis} multiple={false} />
            </div>
          </Section>
          <Section title="옵션 구성">
            <div className="field-row">
              <OptionDimension label="컬러 · 필수" values={colors} setValues={setColors} placeholder="컬러 이름 입력" addLabel="컬러 추가" />
              <OptionDimension label="크기·규격 · 필수" values={sizes} setValues={setSizes} placeholder="규격명·치수 입력" addLabel="크기·규격 추가" />
            </div>
            <p className="t-control">컬러 {colors.length}개 × 크기 {sizes.length}개 = 옵션 {combos.length}개 · 아래에서 조합과 가격을 확인하세요.</p>
            <p className="t-ui">값을 추가하면 조합이 생성됩니다. 제작·판매 이력이 있는 옵션은 삭제 대신 사용 중지로 관리합니다.</p>
          </Section>
          <Section title="옵션별 가격">
            <div className="table">
              <div className="table__head t-ui">
                <span className="table__grow">옵션</span>
                <span className="table__grow">제작원가 · 필수</span>
                <span className="table__grow">판매가 · 필수</span>
                <span style={{ width: 168 }}>금액 기준</span>
              </div>
              {combos.map((o) => {
                const custom = o.endsWith('/ M')
                return (
                  <div key={o} className="table__row table__row--input">
                    <span className="table__grow t-control">{o}</span>
                    <input className="table__grow compact-input" aria-label={`${o} 제작원가`} defaultValue={custom ? '13,000원' : '12,000원'} />
                    <input className="table__grow compact-input" aria-label={`${o} 판매가`} defaultValue={custom ? '35,000원' : '30,000원'} />
                    <span className="t-ui" style={{ width: 168 }}>{custom ? '개별 금액' : '기본 금액 적용'}</span>
                  </div>
                )
              })}
            </div>
            <p className="t-ui">옵션의 금액을 수정해도 다른 옵션의 금액은 유지돼요.</p>
          </Section>
        </div>
      </div>
      <PinnedFooter note="작성 중 · 내용 저장됨">
        <div className="btn-row btn-row--tight">
          <Button href={paths.products}>나가기</Button>
          <Button href={`${paths.productNew}?step=1`}>이전: 기본 정보</Button>
          <Button tone="ink" href={`${paths.productNew}?step=3`}>다음: 수량·확인</Button>
        </div>
      </PinnedFooter>
    </>
  )
}

const QTY = [
  { option: '레드 / S', made: 30, sold: 6 },
  { option: '레드 / M', made: 20, sold: 4 },
  { option: '블루 / S', made: 30, sold: 5 },
  { option: '블루 / M', made: 20, sold: 5 },
]

function QuantityStep() {
  const [rows, setRows] = useState(QTY.map((r) => ({ ...r, min: 5 })))
  const made = rows.reduce((s, r) => s + (Number(r.made) || 0), 0)
  const sold = rows.reduce((s, r) => s + (Number(r.sold) || 0), 0)
  const update = (i, key) => (e) => setRows(rows.map((r, j) => (j === i ? { ...r, [key]: e.target.value.replace(/\D/g, '') } : r)))
  return (
    <>
      <Heading step={3} title="제작 수량과 판매량을 확인하세요"
        subtitle="칠보 컬러 팔찌 · 실제 제작 수량과 현재까지 판매한 수량을 입력해주세요." />
      <div className="viewport">
        <div className="container stack-32">
          <div className="row row--top">
            <Field id="p-basis-date" label="기초 수량 기준일 · 필수" defaultValue="2026.11.25" className="w-400" />
            <p className="t-ui">이미 보유한 수량과 기존 누적 판매량을 등록합니다.<br />일자가 없는 기존 판매량은 오늘 판매량과 새 정산에 다시 반영하지 않습니다.</p>
          </div>
          <div className="cols-3">
            <InfoCard title={`제작 수량 ${made}개`} body="실제로 제작한 수량" />
            <InfoCard title={`누적 판매량 ${sold}개`} body="현재까지 판매한 수량" />
            <InfoCard title={`현재 재고 ${made - sold}개`} body={`제작 수량 ${made} − 누적 판매량 ${sold}`} />
          </div>
          <Section title="옵션별 수량">
            <div className="table">
              <div className="table__head t-ui">
                <span style={{ width: 200 }}>옵션</span>
                <span className="table__grow">제작 수량</span>
                <span className="table__grow">누적 판매량</span>
                <span className="table__grow">현재 재고</span>
                <span className="table__grow">보충 기준</span>
              </div>
              {rows.map((r, i) => (
                <div key={r.option} className="table__row table__row--input">
                  <span className="t-control" style={{ width: 200 }}>{r.option}</span>
                  <input className="table__grow compact-input" inputMode="numeric" aria-label={`${r.option} 제작 수량`} value={r.made} onChange={update(i, 'made')} />
                  <input className="table__grow compact-input" inputMode="numeric" aria-label={`${r.option} 누적 판매량`} value={r.sold} onChange={update(i, 'sold')} />
                  <output className="table__grow compact-input compact-input--readonly">{(Number(r.made) || 0) - (Number(r.sold) || 0)}</output>
                  <input className="table__grow compact-input" inputMode="numeric" aria-label={`${r.option} 보충 기준`} value={r.min} onChange={update(i, 'min')} />
                </div>
              ))}
            </div>
            <p className="t-ui">현재 재고는 제작 수량과 누적 판매량을 기준으로 계산해요. 반품·불량 등은 제품 정보의 재고 조정에서 기록해요.</p>
            <p className="t-ui">보충 기준은 재고가 줄었을 때 확인할 기준이에요. 오늘 판매량은 날짜별 판매 기록으로 집계해요.</p>
          </Section>
          <div className="card card--muted">
            <div className="status-row">
              <p className="t-row-title">등록할 정보 확인</p>
              <p className="t-ui" style={{ width: 180 }}>필수 정보 입력 완료</p>
            </div>
            <p className="t-control">사진 2장 · 제작 의도·소재·제작 과정 입력 완료<br />컬러·크기 4개 옵션 · 원가·판매가·수량 입력 완료</p>
            <p className="t-ui">등록 후 AI에서 제품을 확인하고 다음 작업을 선택할 수 있어요.</p>
          </div>
        </div>
      </div>
      <PinnedFooter note="필수 정보 입력 완료 · 등록할 수 있어요.">
        <div className="btn-row btn-row--tight">
          <Button href={paths.products}>나가기</Button>
          <Button href={`${paths.productNew}?step=2`}>이전: 옵션·가격</Button>
          <Button tone="ink" href={paths.chat}>등록하고 AI로 이어가기</Button>
        </div>
      </PinnedFooter>
    </>
  )
}

// state=missing 이면 HF-PRD-09(필수 입력 안내) 상태로 연다.
export default function ProductNew({ step = '1', state }) {
  const [data, setData] = useState(state === 'missing'
    ? { name: '칠보 컬러 팔찌', intent: '', material: '칠보 장식 · 은 체인', process: '' }
    : {
      name: '칠보 컬러 팔찌',
      intent: '일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.',
      material: '칠보 장식 · 은 체인',
      process: '도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장',
    })
  const set = (key) => (e) => setData({ ...data, [key]: e.target.value })
  return (
    <Shell section="products">
      {step === '2' ? <OptionStep /> : step === '3' ? <QuantityStep /> : <BasicStep data={data} set={set} />}
    </Shell>
  )
}
