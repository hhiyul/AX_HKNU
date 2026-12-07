// PRD-10 상세 · PRD-11/12/13 기록 대화상자 · PRD-11S/13S 저장 완료 · PRD-14 변동 이력 · PRD-10E 수정
import { useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Icon, Modal } from '../components/ui.jsx'
import { brand, project } from '../data/sample.js'
import { OPTION_ROWS } from '../data/products.js'
import { PhotoDialog } from './Products.jsx'
import productPhoto from '../assets/img/product-bracelet.jpg'

const stockOf = (r) => r.made - r.sold

function Metrics({ items }) {
  return (
    <div className="row g16">
      {items.map(([t, n, b]) => (
        <div key={t} className="metric">
          <p className="t-16-title">{t}</p>
          <p className="t-24sb">{n}</p>
          <p className="t-13r">{b}</p>
        </div>
      ))}
    </div>
  )
}

function PriceTable({ editable }) {
  return (
    <div className="col">
      <div className="table-row t-14r">
        <p className="grow">옵션</p>
        <p className="grow">제작원가</p>
        <p className="grow">판매가</p>
        <p style={{ width: 168 }}>금액 기준</p>
      </div>
      {OPTION_ROWS.map((r) => (
        <div key={r.color + r.size} className="table-row table-row--line" style={{ height: 80 }}>
          <p className="t-16r" style={{ width: 321 }}>{`${r.color} / ${r.size}`}</p>
          <input className="cell-input grow" defaultValue={r.cost} readOnly={!editable} />
          <input className="cell-input grow" defaultValue={r.price} readOnly={!editable} />
          <p className="t-14r" style={{ width: 168 }}>
            {r.basis}
          </p>
        </div>
      ))}
    </div>
  )
}

/* ── PRD-11 · 12 · 13 기록 대화상자 ── */
const RECORD = {
  production: {
    title: '제작 수량 기록',
    desc: '칠보 컬러 팔찌 · 수량을 입력한 옵션만 이번 기록에 반영합니다.',
    fields: [
      ['제작일(필수)', '2026.11.25'],
      ['제작 메모', '공방 제작 완료'],
      ['대상 제품', '칠보 컬러 팔찌'],
    ],
    qtyLabel: '추가 제작 수량',
    sign: 1,
    init: [10, 0, 0, 0],
    note: '실제로 제작이 완료된 수량을 입력하세요. 제작 예정량은 기록하지 않습니다.',
    save: '제작 기록 저장',
    done: '/products/bracelet/saved?type=production',
  },
  sale: {
    title: '판매 기록',
    desc: '칠보 컬러 팔찌 · 판매 수량과 실제 판매가를 한 번만 기록해요.',
    fields: [
      ['판매일(필수)', '2026.11.25'],
      ['거래처', '직접 판매'],
      ['거래 메모', '오프라인 판매'],
    ],
    qtyLabel: '판매 수량',
    sign: -1,
    init: [5, 0, 0, 0],
    note: '판매 수량은 현재 재고 이하로 입력해주세요.',
    save: '판매 기록 저장',
    done: '/products/bracelet/history',
  },
  adjust: {
    title: '재고 조정',
    desc: '칠보 컬러 팔찌 · 수량을 입력한 옵션만 이번 기록에 반영합니다.',
    fields: [
      ['조정일(필수)', '2026.11.25'],
      ['증감 방향(필수)', '감소'],
      ['조정 사유(필수)', '불량'],
    ],
    qtyLabel: '감소 수량',
    sign: -1,
    init: [2, 0, 0, 0],
    note: '조정 수량과 사유를 확인해주세요. 기록은 변동 이력에 남습니다.',
    save: '조정 기록 저장',
    done: '/products/bracelet/saved?type=adjust',
  },
}

const won = (n) => `${n.toLocaleString('ko-KR')}원`
const unitPrice = (r) => Number(r.price.replace(/[^0-9]/g, ''))

function RecordDialog({ kind, onClose }) {
  const c = RECORD[kind]
  const [qty, setQty] = useState(c.init)
  const [pay, setPay] = useState('미입금')
  const total = qty.reduce((s, q) => s + q, 0)
  const stock = OPTION_ROWS.reduce((s, r) => s + stockOf(r), 0)
  const after = stock + c.sign * total
  const saleAmount = OPTION_ROWS.reduce((s, r, i) => s + qty[i] * unitPrice(r), 0)
  const sale = kind === 'sale'
  const setQ = (i) => (e) => {
    const v = Number(e.target.value.replace(/[^0-9]/g, '')) || 0
    setQty((a) => a.map((x, j) => (j === i ? v : x)))
  }
  return (
    <Modal width={960} radius={8} onClose={onClose} style={{ borderColor: 'var(--ax-border-subtle)' }}>
      <div className="col g8">
        <div className="row g16" style={{ minHeight: 48 }}>
          <h2 className="t-24sb grow">{c.title}</h2>
          <button type="button" className="icon-btn icon-btn--44" aria-label="닫기" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </div>
        <p className="t-16r">{c.desc}</p>
      </div>
      <div className="row g16">
        {c.fields.map(([l, v]) => (
          <label key={l} className="field" style={{ width: 288 }}>
            <span className="field__label">{l}</span>
            <input className="input input--r8" defaultValue={v} />
          </label>
        ))}
      </div>
      {sale && (
        <div className="col g8">
          <p className="t-14m">입금 상태</p>
          <div className="segmented">
            {['미입금', '일부 입금', '입금 완료'].map((p) => (
              <button key={p} type="button" aria-pressed={pay === p} onClick={() => setPay(p)}>
                {p}
              </button>
            ))}
          </div>
          <p className="t-13r c-secondary">입금되면 이 판매 내역에서 상태를 바꿀 수 있어요.</p>
        </div>
      )}
      <div className="preview-box">
        {sale ? (
          <>
            <p className="t-16sb">{`판매 ${total}개 · ${won(saleAmount)} · 재고 ${stock} → ${after}개`}</p>
            <p className="t-14r">{`${pay} ${won(saleAmount)} · 입금되면 이 판매 내역의 상태만 바꾸세요.`}</p>
          </>
        ) : kind === 'adjust' ? (
          <>
            <p className="t-16sb">{`재고 ${stock} → ${after}개`}</p>
            <p className="t-14r">{`불량 ${total}개 차감 · 판매량과 입금액은 유지돼요.`}</p>
          </>
        ) : (
          <>
            <p className="t-16sb">{`재고 ${stock} → ${after}개`}</p>
            <p className="t-14r">{`제작 완료 ${total}개 추가 · 누적 제작 100 → ${100 + total}개`}</p>
          </>
        )}
      </div>
      <div className="record-table">
        <div className="row g16 t-14m" style={{ height: 40, padding: '0 16px' }}>
          <p className={sale ? '' : 'grow'} style={sale ? { width: 198 } : undefined}>
            옵션
          </p>
          <p style={{ width: sale ? 88 : 144 }}>현재 재고</p>
          <p style={{ width: sale ? 96 : 144 }}>{c.qtyLabel}</p>
          {sale && <p style={{ width: 136 }}>실제 단가</p>}
          {sale && <p style={{ width: 144 }}>판매 금액</p>}
          <p style={{ width: 136 }}>변경 후 재고</p>
        </div>
        {OPTION_ROWS.map((r, i) => (
          <div key={r.color + r.size} className="row g16 record-table__row">
            <p className={`t-14r ${sale ? '' : 'grow'}`} style={sale ? { width: 198 } : undefined}>{`${r.color} / ${r.size}`}</p>
            <p className="t-14r" style={{ width: sale ? 88 : 144 }}>{`${stockOf(r)}개`}</p>
            <input className="cell-input cell-input--num" style={{ width: sale ? 96 : 144, height: 44, background: 'var(--ax-bg-surface)' }} value={qty[i]} onChange={setQ(i)} />
            {sale && <input className="cell-input" style={{ width: 136, height: 44, background: 'var(--ax-bg-surface)' }} defaultValue={r.price} />}
            {sale && (
              <p className="t-14r" style={{ width: 144 }}>
                {won(qty[i] * unitPrice(r))}
              </p>
            )}
            <p className="t-14r" style={{ width: 136 }}>{`${stockOf(r) + c.sign * qty[i]}개`}</p>
          </div>
        ))}
      </div>
      <p className="t-14r">{c.note}</p>
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button onClick={() => go(c.done)}>{c.save}</Button>
      </div>
    </Modal>
  )
}

/* ── PRD-10 제품 상세 ── */
export function ProductDetail({ query }) {
  const [dialog, setDialog] = useState(query.dialog || null)
  return (
    <AppShell scope="project" active="products" overlay={dialog && <RecordDialog kind={dialog} onClose={() => setDialog(null)} />}>
      <Page
        title="칠보 컬러 팔찌"
        sub={`${brand.name} · ${project.name} · 등록 완료`}
        headExtra={
          <div className="row g16">
            <Button variant="secondary" onClick={() => setDialog('production')}>
              제작 수량 기록
            </Button>
            <Button onClick={() => setDialog('sale')}>판매 기록</Button>
            <Button variant="secondary" onClick={() => setDialog('adjust')}>
              재고 조정
            </Button>
            <Button variant="secondary" onClick={() => go('/products/bracelet/history')}>
              변동 이력 보기
            </Button>
          </div>
        }
        footerSurface
        footer={
          <>
            <p className="t-14r grow">수량 변경은 제작·판매·재고 조정으로 기록합니다.</p>
            <Button variant="secondary" onClick={() => go('/products')}>
              제품 목록
            </Button>
            <Button variant="secondary" onClick={() => go('/products/bracelet/edit')}>
              제품 정보 수정
            </Button>
            <Button variant="secondary" onClick={() => go('/chat/start')}>
              AI에서 활용하기
            </Button>
          </>
        }
      >
        <div className="col g16">
          <Metrics
            items={[
              ['오늘 판매량', '0개', '오늘 날짜의 판매 기록'],
              ['누적 판매량', '20개', '기존 판매 + 이후 판매 기록'],
              ['현재 재고', '80개', '제작 100 − 판매 20 + 조정 0'],
            ]}
          />
          <p className="t-14r">제품별 수량은 옵션별 기록을 합산합니다. 반품·불량·증정은 재고 조정에 사유를 남겨주세요.</p>
        </div>
        <section className="col g24">
          <p className="t-16sb">옵션별 수량</p>
          <div className="col">
            <div className="table-row t-14r">
              <p style={{ width: 200 }}>옵션</p>
              <p className="grow">제작 수량</p>
              <p className="grow">누적 판매량</p>
              <p className="grow">현재 재고</p>
              <p className="grow">보충 기준</p>
            </div>
            {OPTION_ROWS.map((r) => (
              <div key={r.color + r.size} className="table-row table-row--line t-16sb" style={{ height: 80, letterSpacing: '0.32px' }}>
                <p className="t-16r" style={{ width: 200 }}>{`${r.color} / ${r.size}`}</p>
                <p className="grow" style={{ paddingLeft: 16 }}>
                  {r.made}
                </p>
                <p className="grow" style={{ paddingLeft: 16 }}>
                  {r.sold}
                </p>
                <p className="grow" style={{ paddingLeft: 16 }}>
                  {stockOf(r)}
                </p>
                <p className="grow" style={{ paddingLeft: 16 }}>
                  {r.min}
                </p>
              </div>
            ))}
          </div>
        </section>
        <div className="col g24">
          <div className="row-top g16">
            {['대표 이미지', '상세 이미지'].map((c) => (
              <div key={c} className="col g8 grow">
                <img className="photo-tile" src={productPhoto} alt={c} />
                <p className="t-14r">{c}</p>
              </div>
            ))}
          </div>
          <section className="col g24">
            <p className="t-16sb">제품 정보</p>
            {[
              ['제작 의도', '일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.'],
              ['소재', '칠보 장식 · 은 체인'],
              ['제작 과정', '도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장'],
              ['컬러·크기', '레드·블루 / S: 둘레 16cm, M: 둘레 18cm'],
            ].map(([l, v]) => (
              <p key={l} className="t-16r">
                {l}
                <br />
                {v}
              </p>
            ))}
          </section>
          <div className="card card--r8">
            <p className="t-16sb">프로젝트 목적</p>
            <p className="t-16r">펀딩 · SNS 홍보</p>
            <p className="t-14r">연결된 문서·할 일 없음</p>
          </div>
        </div>
        <section className="col g24">
          <p className="t-16sb">옵션별 가격</p>
          <PriceTable />
        </section>
      </Page>
    </AppShell>
  )
}

function HistoryHead() {
  return (
    <div className="history-row history-row--head t-14r">
      <p style={{ width: 140 }}>날짜</p>
      <p style={{ width: 80 }}>유형</p>
      <p className="grow">옵션</p>
      <p className="right" style={{ width: 80 }}>
        증감
      </p>
      <p className="right" style={{ width: 120 }}>
        반영 후 재고
      </p>
      <p style={{ width: 600 }}>기록 내용</p>
    </div>
  )
}

function HistoryRow({ date, type, option, delta, after, text, bold }) {
  return (
    <div className="history-row t-16r">
      <p style={{ width: 140 }}>{date}</p>
      <p style={{ width: 80 }}>{type}</p>
      <p className="grow">{option}</p>
      <p className={`right ${bold ? 't-16sb' : ''}`} style={{ width: 80 }}>
        {delta}
      </p>
      <p className={`right ${bold ? 't-16sb' : ''}`} style={{ width: 120 }}>
        {after}
      </p>
      <p style={{ width: 600 }}>{text}</p>
    </div>
  )
}

/* ── PRD-11S · PRD-13S 저장 완료 ── */
export function RecordSaved({ query }) {
  const adjust = query.type === 'adjust'
  return (
    <AppShell scope="project" active="products">
      <Page
        title={adjust ? '재고 조정을 저장했어요' : '제작 기록을 저장했어요'}
        sub="칠보 컬러 팔찌 · 레드 / S"
        width={1440}
        actions={
          <div className="row g12">
            <Button variant="secondary" size="sm" onClick={() => go('/products/bracelet')}>
              제품 정보로 돌아가기
            </Button>
            <Button variant="secondary" size="sm" onClick={() => go('/home')}>
              프로젝트 홈
            </Button>
          </div>
        }
      >
        <Metrics
          items={
            adjust
              ? [
                  ['최근 판매량', '0개', '판매일 기준'],
                  ['누적 판매량', '20개', '기존 판매 + 이후 기록'],
                  ['현재 재고', '78개', '제작 100 − 판매 20 − 조정 2'],
                ]
              : [
                  ['최근 판매량', '0개', '판매일 기준'],
                  ['누적 판매량', '20개', '기존 판매 + 이후 기록'],
                  ['현재 재고', '90개', '제작 110 − 판매 20'],
                ]
          }
        />
        <div className="card" style={{ padding: 0, gap: 0 }}>
          <p className="t-18sb" style={{ padding: '24px 24px 16px' }}>
            {adjust ? '저장한 재고 조정' : '저장한 제작 기록'}
          </p>
          <HistoryHead />
          <HistoryRow
            date="2026.11.25"
            type={adjust ? '조정' : '제작'}
            option="레드 / S"
            delta={adjust ? '−2개' : '+10개'}
            after={adjust ? '78개' : '90개'}
            text={adjust ? '불량 2개 차감 · 판매량과 입금액 유지' : '추가 제작 10개 · 제작 수량 100 → 110개'}
            bold
          />
        </div>
        <div className="col g12 t-14r">
          <p>
            기초 수량 기준: 2026.11.25 · 제작 100개 / 기존 누적 판매 20개 / 재고 80개
            <br />
            기존 누적 판매는 오늘 판매량과 신규 정산에 다시 반영하지 않습니다.
          </p>
          <p>
            기록을 잘못 남겼나요? 수량을 직접 덮어쓰지 않고 원기록을 남긴 채 정정해야 합니다.
            <br />
            판매 취소와 환불은 재고 조정만으로 처리되지 않습니다.
          </p>
        </div>
      </Page>
    </AppShell>
  )
}

/* ── PRD-14 수량 변동 이력 ── */
const HISTORY = [
  { date: '2026.11.25', type: '판매', option: '레드 / S', delta: '−5개', after: '75개', text: '판매 5개 · 150,000원 · 미입금 · S-1125-01' },
]

export function ProductHistory() {
  const [tab, setTab] = useState('전체')
  const [open, setOpen] = useState(true)
  const rows = HISTORY.filter((h) => tab === '전체' || h.type === tab)
  return (
    <AppShell scope="project" active="products">
      <Page
        width={1440}
        title={
          <span className="row g24">
            <button type="button" className="icon-btn" aria-label="뒤로" onClick={() => go('/products/bracelet')}>
              <Icon name="arrow-left" size={20} />
            </button>
            수량 변동 이력
          </span>
        }
        sub="칠보 컬러 팔찌의 제작·판매·재고 조정 내역을 확인하세요."
      >
        <Metrics
          items={[
            ['최근 판매 수량', '5개', '2026.11.25 판매 기록'],
            ['누적 판매 수량', '25개', '기초 20개 + 이후 기록 5개'],
            ['현재 재고', '75개', '제작 100개 − 누적 판매 25개'],
          ]}
        />
        <div className="card" style={{ padding: 0, gap: 0 }}>
          <div className="row between" style={{ padding: '16px 24px' }}>
            <div className="row g8">
              {['전체', '제작', '판매', '조정'].map((t) => (
                <button key={t} type="button" className="tab-pill" aria-pressed={tab === t} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
            <button type="button" className="select" style={{ width: 200 }}>
              <span className="grow t-16r" style={{ textAlign: 'left' }}>
                전체 옵션
              </span>
              <Icon name="chevron-down" size={20} />
            </button>
          </div>
          <HistoryHead />
          {rows.length === 0 && <p className="t-14r c-secondary" style={{ padding: 24 }}>이 유형의 기록이 아직 없어요.</p>}
          {rows.map((h) => (
            <div key={h.text}>
              <button type="button" className="wfull" style={{ textAlign: 'left' }} onClick={() => setOpen((o) => !o)}>
                <HistoryRow {...h} />
              </button>
              {open && h.type === '판매' && (
                <div className="history-detail">
                  <div className="row between">
                    <p className="t-16sb">연결된 판매·정산 기록</p>
                    <p className="t-16r c-secondary">판매 S-1125-01 ↔ 정산 A-1125-01</p>
                  </div>
                  <div className="row-top">
                    {[
                      ['판매일', '2026.11.25', 245],
                      ['판매 수량', '5개', 178],
                      ['단가', '30,000원', 222],
                      ['판매 금액', '150,000원', 245],
                      ['입금', '0원', 200],
                      ['미입금', '150,000원', 200],
                    ].map(([l, v, w]) => (
                      <div key={l} className="col g8" style={{ width: w }}>
                        <p className="t-16r c-secondary">{l}</p>
                        <p className="t-18sb" style={{ letterSpacing: 0 }}>
                          {v}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="t-16r c-secondary">입금이 추가돼도 판매 수량은 다시 차감하지 않습니다.</p>
                </div>
              )}
            </div>
          ))}
          <div className="col g12 t-13r c-secondary" style={{ padding: 24 }}>
            <p>기초 수량 · 2026.11.25 · 제작 100개 / 기존 판매 20개 / 재고 80개</p>
            <p>잘못 남긴 수량은 원기록을 보존하고 정정해요. 판매 취소·환불은 해당 판매 내역에서 처리해주세요.</p>
          </div>
        </div>
      </Page>
    </AppShell>
  )
}

/* ── PRD-10E 제품 정보 수정 ── */
export function ProductEdit() {
  const [basis, setBasis] = useState(['실제 기록'])
  const [dialog, setDialog] = useState(false)
  const [f, setF] = useState({
    name: '칠보 컬러 팔찌',
    material: '칠보 장식 · 은 체인',
    intent: '일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.',
    process: '도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장',
    cost: '12,000원',
    price: '30,000원',
  })
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  const actions = (
    <>
      <Button variant="text" onClick={() => go('/products/bracelet')}>
        취소
      </Button>
      <Button onClick={() => go('/products/bracelet')}>변경 사항 저장</Button>
    </>
  )
  return (
    <AppShell scope="project" active="products" overlay={dialog && <PhotoDialog onClose={() => setDialog(false)} onAdd={() => setDialog(false)} />}>
      <Page
        title="칠보 컬러 팔찌 · 제품 정보 수정"
        sub="설명·사진·가격을 수정합니다. 재고 수량은 개별 기록으로 관리합니다."
        footerSurface
        footer={
          <>
            <p className="t-14r">기존 제품 정보를 수정합니다. 수량 이력은 유지됩니다.</p>
            {actions}
          </>
        }
      >
        <section className="col g16">
          <p className="t-20sb">제품 기본 정보</p>
          <div className="row-top g16">
            <FormField label="제품명(필수)" value={f.name} onChange={set('name')} style={{ flex: 1 }} />
            <FormField label="소재(필수)" value={f.material} onChange={set('material')} style={{ flex: 1 }} />
          </div>
          <FormField multiline label="제작 의도(필수)" value={f.intent} onChange={set('intent')} />
          <FormField multiline label="제작 과정(필수)" hint="작업 순서대로 적어주세요. 단계마다 줄을 바꿔도 좋아요." value={f.process} onChange={set('process')} />
          <div className="row g16">
            <div className="col g8 grow">
              <img src={productPhoto} alt="대표 이미지" style={{ width: '100%', height: 248, objectFit: 'cover', borderRadius: 12 }} />
              <p className="t-14r">대표 이미지</p>
            </div>
            <Button variant="secondary" onClick={() => setDialog(true)}>
              사진 추가·순서 변경
            </Button>
          </div>
        </section>
        <section className="col g16">
          <p className="t-20sb">기본 가격과 옵션별 적용</p>
          <div className="row-top g16">
            <FormField label="기본 제작원가" value={f.cost} onChange={set('cost')} style={{ flex: 1 }} />
            <FormField label="기본 판매가" value={f.price} onChange={set('price')} style={{ flex: 1 }} />
          </div>
          <p className="t-14r">
            기본 금액 적용: 레드/S · 블루/S / 개별 금액: 레드/M · 블루/M 35,000원
            <br />
            기본 가격을 바꾸면 기본 금액 적용 옵션만 변경됩니다. 기존 판매 금액은 유지됩니다.
          </p>
          <ChipGroup options={['실제 기록', '예상 가격']} value={basis} onChange={setBasis} multiple={false} />
        </section>
        <section className="col g16">
          <p className="t-20sb">수량 정보 · 읽기 전용</p>
          <Metrics
            items={[
              ['제작 수량', '100개', '기록으로 관리'],
              ['누적 판매량', '20개', '판매 기록으로 관리'],
              ['현재 재고', '80개', '재고 조정으로 관리'],
            ]}
          />
          <p className="t-14r">제작·판매·재고 수량을 변경하려면 제품 상세의 기록 버튼을 이용하세요.</p>
          <div className="row-top g16">
            {OPTION_ROWS.map((r) => (
              <FormField key={r.color + r.size} label={`${r.color} / ${r.size} · 보충 기준`} value={`${r.min}개`} style={{ flex: 1 }} />
            ))}
          </div>
        </section>
        <div className="card" style={{ borderRadius: 0, border: 0 }}>
          <p className="t-16r">연결된 문서는 현재 내용을 유지합니다. 제품 정보 변경을 확인한 뒤 문서에서 반영할 수 있습니다.</p>
        </div>
        <div className="row g16" style={{ justifyContent: 'flex-end' }}>
          {actions}
        </div>
      </Page>
    </AppShell>
  )
}
