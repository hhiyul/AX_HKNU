// PRD-04 · 04A · 05 제품 목록 · PRD-06 ~ 09 첫 제품 등록 · GL / ADD PRODUCT PHOTO
import { useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { AiPanel } from '../components/AiPanel.jsx'
import { Button, ChipGroup, FormField, Icon, Modal, Toast } from '../components/ui.jsx'
import { project } from '../data/sample.js'
import { OPTION_ROWS, products } from '../data/products.js'
import productPhoto from '../assets/img/product-bracelet.jpg'

/* ── 목록 ── */
function FilterTabs({ tabs, value, onChange }) {
  return (
    <div className="row g16">
      {tabs.map((t) => (
        <button
          key={t}
          type="button"
          className="btn"
          style={{ height: 40, color: value === t ? 'var(--ax-button-fg-accent)' : 'var(--ax-text-primary)' }}
          onClick={() => onChange(t)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

function ProductRow({ p }) {
  const low = p.status === '보충 필요'
  const draft = p.status === '입력 필요'
  return (
    <div className="table-row table-row--line" style={{ height: 88 }}>
      <div className="col g8 grow">
        <p className="t-18sb">{p.name}</p>
        <p className="t-14r">{p.desc}</p>
      </div>
      <p className="t-16r" style={{ width: 104 }}>
        {draft ? '—' : `${p.today}개`}
      </p>
      <p className="t-16r" style={{ width: 120 }}>
        {draft ? '—' : `${p.total}개`}
      </p>
      <p className={`t-16r ${low ? 'c-brand' : ''}`} style={{ width: 104 }}>
        {draft ? '—' : `${p.stock}개`}
      </p>
      <div className="row jcenter" style={{ width: 120 }}>
        <span className="badge" style={low ? { background: 'var(--ax-bg-brand-subtle)', color: 'var(--ax-color-brand-700)' } : undefined}>
          {p.status}
        </span>
      </div>
      <Button variant="secondary" size="sm" style={{ width: 96 }} onClick={() => go(draft ? '/products/new/2' : `/products/${p.id}`)}>
        {draft ? '이어서 입력' : '제품 정보'}
      </Button>
    </div>
  )
}

/* /products?state=list|many|empty|prototype */
export function ProductList({ query }) {
  const state = query.state || 'list'
  const rows = state === 'many' ? products : state === 'empty' ? [] : products.slice(0, 1)
  const tabs =
    state === 'many'
      ? ['전체 3', '등록 완료 2', '입력 필요 1']
      : state === 'empty'
        ? ['전체 0', '등록 완료 0', '작성 중 0']
        : state === 'prototype'
          ? ['전체 1', '등록 완료 1', '작성 중 0']
          : ['전체 1', '등록 완료 1']
  const [tab, setTab] = useState(tabs[0])
  const [q, setQ] = useState('')
  const shown = rows.filter((p) => !q || p.name.includes(q))
  return (
    <AppShell scope="project" active="products">
      <Page
        title="제품 목록"
        sub={state === 'empty' ? `${project.name} · 첫 제품을 등록해보세요.` : `${project.name} · 제품 정보와 판매·재고를 관리하세요.`}
      >
        <div className="row g16" style={{ alignItems: 'flex-end' }}>
          <FormField label="제품 검색" placeholder="제품명이나 소재를 입력하세요." value={q} onChange={setQ} style={{ flex: 1 }} />
          <Button onClick={() => go('/products/new/1')}>제품 등록</Button>
        </div>
        <div className="row g16">
          <FilterTabs tabs={tabs} value={tab} onChange={setTab} />
          <p className="t-14r grow right">최근 등록순</p>
        </div>
        {state === 'many' && (
          <div className="alert">
            <p className="t-14m">재고 보충이 필요해요 · 칠보 미니 참 3개 / 보충 기준 5개</p>
          </div>
        )}
        {state === 'empty' ? (
          <div className="card card--r8">
            <p className="t-20sb" style={{ letterSpacing: '-0.4px' }}>
              아직 등록한 제품이 없어요.
            </p>
            <p className="t-14r">제품의 사진과 정보를 기록하고 판매·재고를 관리해보세요.</p>
            <div>
              <Button onClick={() => go('/products/new/1')}>첫 제품 등록</Button>
            </div>
          </div>
        ) : (
          <div className={state === 'prototype' ? 'col' : 'table'}>
            <div className={`table-row t-14m ${state === 'prototype' ? '' : 'table-head'}`} style={{ height: 44 }}>
              <p className="grow">제품</p>
              <p style={{ width: 104 }}>오늘 판매량</p>
              <p style={{ width: 120 }}>누적 판매량</p>
              <p style={{ width: 104 }}>현재 재고</p>
              <p className="center" style={{ width: 120 }}>
                상태
              </p>
              <p style={{ width: 96 }} />
            </div>
            {shown.map((p) => (
              <ProductRow key={p.id} p={p} />
            ))}
          </div>
        )}
        {state !== 'empty' &&
          (state === 'prototype' ? (
            <p className="t-14r">오늘 판매량은 날짜별 판매 기록으로 집계하고, 누적 판매량과 재고는 제품 정보에서 관리해요.</p>
          ) : (
            <div className="col g24">
              <p className="t-13r">판매를 기록하면 판매량과 재고가 함께 갱신돼요.</p>
              {state === 'many' && <p className="t-13r">입력 중인 제품은 판매·재고 집계에서 제외돼요.</p>}
            </div>
          ))}
      </Page>
    </AppShell>
  )
}

/* ── 등록 단계 ── */
const STEP_LABELS = ['기본 정보', '옵션·가격', '수량·확인']

function RegisterSteps({ current }) {
  return (
    <div className="row g16 wfull">
      {STEP_LABELS.map((l, i) => (
        <button
          key={l}
          type="button"
          className="reg-step"
          aria-current={i === current ? 'step' : undefined}
          onClick={() => go(`/products/new/${i + 1}`)}
        >
          <span className="t-18sb" style={{ width: 28, letterSpacing: 0 }}>
            {i + 1}
          </span>
          <span className="col grow" style={{ textAlign: 'left' }}>
            <span className="t-16r">{l}</span>
            {i < current && <span className="t-14r">입력 완료</span>}
          </span>
        </button>
      ))}
    </div>
  )
}

function RegisterLayout({ step, title, sub, footer, children, overlay }) {
  return (
    <AppShell scope="project" active="products" overlay={overlay}>
      <Page
        title={title}
        sub={sub}
        headExtra={<RegisterSteps current={step} />}
        footer={footer}
        footerSurface
      >
        {children}
      </Page>
    </AppShell>
  )
}

/* GL / ADD PRODUCT PHOTO · PRODUCT PHOTO READY */
export function PhotoDialog({ onClose, onAdd }) {
  const ref = useRef(null)
  const [file, setFile] = useState(null)
  const pick = (f) => f && setFile({ name: f.name, url: URL.createObjectURL(f) })
  return (
    <Modal width={560} onClose={onClose}>
      {file ? (
        <>
          <h2 className="t-24sb">추가할 사진을 확인하세요.</h2>
          <div className="col g8">
            <img src={file.url} alt="" style={{ width: '100%', height: 248, objectFit: 'cover', borderRadius: 12 }} />
            <p className="t-14r">{`${file.name} · 1개 선택됨`}</p>
          </div>
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <Button onClick={() => onAdd?.(file)}>사진 추가</Button>
          </div>
        </>
      ) : (
        <>
          <h2 className="t-24sb">제품 사진 추가</h2>
          <p className="t-16r">대표 사진과 상세 사진을 함께 보관하고 작업에 활용해요.</p>
          <div
            className="drop-zone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              pick(e.dataTransfer.files?.[0])
            }}
          >
            <p className="t-16r">이미지를 끌어 놓거나 파일을 선택하세요.</p>
            <Button variant="secondary" className="btn--regular" onClick={() => ref.current?.click()}>
              파일 선택
            </Button>
            <p className="t-14r">JPG, PNG 이미지</p>
            <input ref={ref} type="file" accept="image/png,image/jpeg" hidden onChange={(e) => pick(e.target.files?.[0])} />
          </div>
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" className="btn--regular" onClick={onClose}>
              취소
            </Button>
          </div>
        </>
      )}
    </Modal>
  )
}

/* PRD-06 · PRD-09 */
export function RegisterBasic({ query }) {
  const [photos, setPhotos] = useState([
    { url: productPhoto, caption: '대표 이미지' },
    { url: productPhoto, caption: '상세 이미지' },
  ])
  const [f, setF] = useState({
    name: '칠보 컬러 팔찌',
    intent: '일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.',
    material: '칠보 장식 · 은 체인',
    process: '도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장',
  })
  const [dialog, setDialog] = useState(false)
  const [tried, setTried] = useState(false)
  const [ai, setAi] = useState(query?.ai === '1' || query?.ai === 'error')
  const [applied, setApplied] = useState(false)
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  const LABELS = { name: '제품명', intent: '제작 의도', material: '소재', process: '제작 과정' }
  const missing = Object.keys(LABELS).filter((k) => !f[k].trim())
  const blocked = missing.length > 0
  const need = (k) => tried && !f[k].trim()
  const josa = (k) => (k === 'process' || k === 'intent' ? '을' : '를')
  const hintOf = (k, base) => (need(k) || (blocked && !f[k].trim()) ? `입력 필요 · ${LABELS[k]}${josa(k)} 적어주세요.` : base)

  return (
    <RegisterLayout
      step={0}
      overlay={
        ai && (
          <AiPanel
            topic="제품 기본 정보 · 제작 의도"
            request="이 뜻은 유지하고 조금 더 자연스럽게 정리해 주세요."
            original={f.intent}
            suggestion="일상 옷차림에 작은 색의 포인트가 되는 칠보 팔찌를 만듭니다."
            fail={query?.ai === 'error'}
            onApply={(v) => {
              set('intent')(v)
              setAi(false)
              setApplied(true)
            }}
            onClose={() => setAi(false)}
          />
        )
      }
      title="제품의 기본 정보를 기록하세요"
      sub={blocked ? `${project.name} · 입력할 항목을 확인해주세요.` : `${project.name} · 내용을 입력하면 작성 중인 제품으로 보관해요.`}
      footer={
        <>
          <p className="t-14r grow">{blocked ? `입력 필요 · ${missing.map((k) => LABELS[k]).join('·')}` : '작성 중 · 내용 저장됨'}</p>
          <Button variant="secondary" onClick={() => go('/home?state=draft')}>
            나가기
          </Button>
          <Button
            disabled={blocked}
            onClick={() => {
              setTried(true)
              if (!blocked) go('/products/new/2')
            }}
          >
            다음: 옵션·가격
          </Button>
        </>
      }
    >
      <div className="col g24">
        <div className="col g16">
          <p className="t-14m">제품 사진(필수)</p>
          <div className="row-top g16">
            {photos.map((p, i) => (
              <div key={i} className="col g8 grow">
                <img className="photo-tile" src={p.url} alt={p.caption} />
                <p className="t-14r">{p.caption}</p>
              </div>
            ))}
          </div>
          <div>
            <Button variant="secondary" icon="image-plus" onClick={() => setDialog(true)}>
              사진 추가
            </Button>
          </div>
        </div>
        <FormField label="제품명(필수)" value={f.name} onChange={set('name')} hint={blocked && !f.name.trim() ? hintOf('name') : undefined} />
        <FormField multiline label="제작 의도(필수)" placeholder="제작 의도를 입력하세요." value={f.intent} onChange={set('intent')} hint={blocked && !f.intent.trim() ? hintOf('intent') : undefined} />
        {!blocked && (
          <div>
            <Button variant="text" onClick={() => setAi(true)}>
              이 항목 AI 도움
            </Button>
          </div>
        )}
        <FormField label="소재(필수)" value={f.material} onChange={set('material')} hint={blocked && !f.material.trim() ? hintOf('material') : undefined} />
        <FormField
          multiline
          label="제작 과정(필수)"
          placeholder="제작 과정을 입력하세요."
          value={f.process}
          onChange={set('process')}
          hint={hintOf('process', '순서대로 정리하면 제작 계획에 활용할 수 있어요.')}
        />
      </div>
      <div className="col g24">
        <div className="card card--r8">
          <p className="t-16sb">제품 등록</p>
          <span className="hr" style={{ background: 'var(--ax-bg-subtle)' }} />
          {blocked && <p className="t-14r">작성 중 · 내용 저장됨</p>}
          <p className="t-16r">중간에 나가도 프로젝트 홈에서 이어서 입력할 수 있어요.</p>
        </div>
        {blocked && (
          <div className="card card--r8" style={{ borderWidth: 2 }}>
            <p className="t-16sb">입력할 정보가 남아 있어요.</p>
            <p className="t-16r">{missing.map((k) => LABELS[k]).join(' · ')}</p>
            <p className="t-13r">입력을 마치면 다음 단계로 이동할 수 있어요.</p>
          </div>
        )}
      </div>
      {dialog && (
        <PhotoDialog
          onClose={() => setDialog(false)}
          onAdd={(file) => {
            setPhotos((p) => [...p, { url: file.url, caption: '추가 이미지' }])
            setDialog(false)
          }}
        />
      )}
      {applied && <Toast onDone={() => setApplied(false)}>제작 의도에 AI 수정안을 반영했어요.</Toast>}
    </RegisterLayout>
  )
}

function OptionValues({ label, values, onRemove, onAdd, placeholder, addLabel, radius = 6 }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    if (!draft.trim()) return
    onAdd(draft.trim())
    setDraft('')
  }
  return (
    <div className="col g16 grow">
      <p className="t-14m">{label}</p>
      <div className="row wrap" style={{ gap: '8px 16px' }}>
        {values.map((v) => (
          <span key={v} className="option-value" style={{ borderRadius: radius }}>
            <span className="t-16r">{v}</span>
            <button type="button" className="icon-btn icon-btn--48" aria-label={`${v} 삭제`} onClick={() => onRemove(v)}>
              <Icon name="x" />
            </button>
          </span>
        ))}
      </div>
      <div className="row g16">
        <input className="memo-input grow" placeholder={placeholder} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} />
        <Button variant="secondary" onClick={add}>
          {addLabel}
        </Button>
      </div>
    </div>
  )
}

/* PRD-07 */
export function RegisterOptions() {
  const [cost, setCost] = useState('12,000원')
  const [price, setPrice] = useState('30,000원')
  const [basis, setBasis] = useState(['실제 기록'])
  const [colors, setColors] = useState(['레드', '블루'])
  const [sizes, setSizes] = useState(['S · 둘레 16cm', 'M · 둘레 18cm'])
  const combos = colors.flatMap((c) => sizes.map((s) => [c, s.split(' ')[0]]))
  const priceOf = (c, s) => OPTION_ROWS.find((r) => r.color === c && r.size === s) || { cost, price, basis: '기본 금액 적용' }
  return (
    <RegisterLayout
      step={1}
      title="컬러·크기별 옵션과 가격을 정리하세요"
      sub="칠보 컬러 팔찌 · 기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요."
      footer={
        <>
          <p className="t-14r grow">작성 중 · 내용 저장됨</p>
          <Button variant="secondary" onClick={() => go('/home?state=draft')}>
            나가기
          </Button>
          <Button variant="secondary" onClick={() => go('/products/new/1')}>
            이전: 기본 정보
          </Button>
          <Button onClick={() => go('/products/new/3')}>다음: 수량·확인</Button>
        </>
      }
    >
      <section className="col g24">
        <p className="t-16sb">기본 가격</p>
        <div className="row-top g16">
          <FormField label="기본 제작원가(필수)" value={cost} onChange={setCost} style={{ flex: 1 }} />
          <FormField label="기본 판매가(필수)" value={price} onChange={setPrice} style={{ flex: 1 }} />
          <div className="col g8 grow">
            <p className="t-14m">가격 정보 기준(필수)</p>
            <ChipGroup options={['실제 기록', '예상값']} value={basis} onChange={setBasis} multiple={false} />
            <p className="t-13r">제작 전이라면 예상 가격으로 기록할 수 있어요.</p>
          </div>
        </div>
      </section>
      <section className="col g24">
        <p className="t-16sb">옵션 구성</p>
        <div className="row-top g16">
          <OptionValues
            label="컬러(필수)"
            values={colors}
            onRemove={(v) => setColors((a) => a.filter((x) => x !== v))}
            onAdd={(v) => setColors((a) => (a.includes(v) ? a : [...a, v]))}
            placeholder="컬러 이름 입력"
            addLabel="컬러 추가"
          />
          <OptionValues
            label="크기·규격(필수)"
            values={sizes}
            radius={8}
            onRemove={(v) => setSizes((a) => a.filter((x) => x !== v))}
            onAdd={(v) => setSizes((a) => (a.includes(v) ? a : [...a, v]))}
            placeholder="규격명·치수 입력"
            addLabel="크기·규격 추가"
          />
        </div>
        <p className="t-14r" style={{ lineHeight: '22px', height: 44, display: 'flex', alignItems: 'center' }}>
          {`컬러 ${colors.length}개 × 크기 ${sizes.length}개 = 옵션 ${combos.length}개 · 아래에서 조합과 가격을 확인하세요.`}
        </p>
        <p className="t-14r">값을 추가하면 조합이 생성됩니다. 제작·판매 이력이 있는 옵션은 삭제 대신 사용 중지로 관리합니다.</p>
      </section>
      <section className="col g24">
        <p className="t-16sb">옵션별 가격</p>
        <div className="col">
          <div className="table-row t-14m">
            <p className="grow">옵션</p>
            <p className="grow">제작원가(필수)</p>
            <p className="grow">판매가(필수)</p>
            <p style={{ width: 168 }}>금액 기준</p>
          </div>
          {combos.map(([c, s]) => {
            const r = priceOf(c, s)
            return (
              <div key={c + s} className="table-row table-row--line" style={{ height: 80 }}>
                <p className="t-16r" style={{ width: 321 }}>{`${c} / ${s}`}</p>
                <input className="cell-input grow" defaultValue={r.cost} />
                <input className="cell-input grow" defaultValue={r.price} />
                <p className="t-14r" style={{ width: 168 }}>
                  {r.basis}
                </p>
              </div>
            )
          })}
        </div>
        <p className="t-14r">옵션의 금액을 수정해도 다른 옵션의 금액은 유지돼요.</p>
      </section>
    </RegisterLayout>
  )
}

/* PRD-08 */
export function RegisterQuantity() {
  const [rows, setRows] = useState(OPTION_ROWS.map((r) => ({ ...r })))
  const [date, setDate] = useState('2026.11.25')
  const setRow = (i, k) => (e) => {
    const v = Number(e.target.value.replace(/[^0-9]/g, '')) || 0
    setRows((a) => a.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  }
  const made = rows.reduce((s, r) => s + r.made, 0)
  const sold = rows.reduce((s, r) => s + r.sold, 0)
  return (
    <RegisterLayout
      step={2}
      title="제작 수량과 판매량을 확인하세요"
      sub="칠보 컬러 팔찌 · 실제 제작 수량과 현재까지 판매한 수량을 입력해주세요."
      footer={
        <>
          <Button variant="secondary" onClick={() => go('/home?state=draft')}>
            나가기
          </Button>
          <Button variant="secondary" onClick={() => go('/products/new/2')}>
            이전: 옵션·가격
          </Button>
          <Button onClick={() => go('/chat/start')}>등록하고 AI로 이어가기</Button>
        </>
      }
    >
      <div className="row g16">
        <FormField label="기초 수량 기준일(필수)" value={date} onChange={setDate} style={{ flex: 1 }} />
        <p className="t-14r grow">
          이미 보유한 수량과 기존 누적 판매량을 등록합니다.
          <br />
          일자가 없는 기존 판매량은 오늘 판매량과 새 정산에 다시 반영하지 않습니다.
        </p>
      </div>
      <div className="row g16">
        {[
          [`제작 수량 ${made}개`, '실제로 제작한 수량'],
          [`누적 판매량 ${sold}개`, '현재까지 판매한 수량'],
          [`현재 재고 ${made - sold}개`, `제작 수량 ${made} − 누적 판매량 ${sold}`],
        ].map(([t, b]) => (
          <div key={b} className="metric">
            <p className="t-18sb">{t}</p>
            <p className="t-14r">{b}</p>
          </div>
        ))}
      </div>
      <section className="col g24">
        <p className="t-16sb">옵션별 수량</p>
        <div className="col">
          <div className="table-row t-14m">
            <p style={{ width: 200 }}>옵션</p>
            <p className="grow">제작 수량</p>
            <p className="grow">누적 판매량</p>
            <p className="grow">현재 재고</p>
            <p className="grow">보충 기준</p>
          </div>
          {rows.map((r, i) => (
            <div key={r.color + r.size} className="table-row table-row--line" style={{ height: 80 }}>
              <p className="t-16r" style={{ width: 200 }}>{`${r.color} / ${r.size}`}</p>
              <input className="cell-input cell-input--num grow" value={r.made} onChange={setRow(i, 'made')} />
              <input className="cell-input cell-input--num grow" value={r.sold} onChange={setRow(i, 'sold')} />
              <p className="cell-input cell-input--num grow" style={{ borderColor: 'transparent' }}>
                {r.made - r.sold}
              </p>
              <input className="cell-input cell-input--num grow" value={r.min} onChange={setRow(i, 'min')} />
            </div>
          ))}
        </div>
        <p className="t-14r">현재 재고는 제작 수량과 누적 판매량을 기준으로 계산해요. 반품·불량 등은 제품 정보의 재고 조정에서 기록해요.</p>
        <p className="t-14r">보충 기준은 재고가 줄었을 때 확인할 기준이에요. 오늘 판매량은 날짜별 판매 기록으로 집계해요.</p>
      </section>
      <div className="card card--r8">
        <div className="row g16">
          <p className="t-18sb grow">등록할 정보 확인</p>
          <p className="t-14r" style={{ width: 180 }}>
            필수 정보 입력 완료
          </p>
        </div>
        <p className="t-16r">
          사진 2장 · 제작 의도·소재·제작 과정 입력 완료
          <br />
          등록한 컬러·크기 옵션 · 원가·판매가·수량 입력 완료
        </p>
        <p className="t-14r">등록 후 AI에서 제품을 확인하고 다음 작업을 선택할 수 있어요.</p>
      </div>
    </RegisterLayout>
  )
}
