// AC-01 정산 · AC-02~06 기타 수입·지출 기록(확인·저장 중·저장·실패) · AC-07/11/12 판매 내역 · AC-08~10 입금 추가 · AC-13 수정 완료
import { useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell } from '../components/Shell.jsx'
import { AiPanel } from '../components/AiPanel.jsx'
import { Button, FormField, Toast } from '../components/ui.jsx'

const won = (n) => `${n < 0 ? '−' : n > 0 ? '+' : ''}${Math.abs(n).toLocaleString('ko-KR')}원`

function AcLayout({ title, sub, children, overlay }) {
  return (
    <AppShell scope="project" active="accounting" overlay={overlay}>
      <div className="work-scroll" style={{ alignItems: 'center', padding: '32px clamp(24px, 4.5vw, 88px) 48px' }}>
        <div className="col g24" style={{ width: '100%', maxWidth: overlay ? 960 : 1080 }}>
          <div className="col g16">
            <h1 className="t-30b">{title}</h1>
            {sub && <p className="t-13r">{sub}</p>}
          </div>
          {children}
        </div>
      </div>
    </AppShell>
  )
}

/* AC-01 */
export function Accounting() {
  const rows = [
    ['칠보 컬러 팔찌 판매', '+100,000원 입금', '남은 금액 50,000원', '/accounting/sale'],
    ['포장재 구입', '−35,000원', '2026.12.02', '/accounting/record'],
  ]
  return (
    <AcLayout title="실제로 오간 금액을 확인해요." sub="제품 판매는 판매 내역과 연결해 집계해요. 그 외 거래만 기타 수입·지출로 추가해주세요.">
      <div className="row g16">
        {[
          ['받은 금액', '+100,000원', '판매금액 150,000원 중 받은 금액', false],
          ['지출', '−35,000원', '실제로 사용한 금액', true],
          ['아직 받을 금액', '50,000원', '입금 대기 중인 판매금액', false],
        ].map(([t, n, b, red]) => (
          <div key={t} className="metric" style={{ minHeight: 132, gap: 12 }}>
            <p className="t-13r">{t}</p>
            <p className={`t-24sb ${red ? 'c-brand' : ''}`}>{n}</p>
            <p className="t-12r">{b}</p>
          </div>
        ))}
      </div>
      {rows.map(([t, a, b, to]) => (
        <button key={t} type="button" className="ac-row" onClick={() => go(to)}>
          <span className="t-14m grow">{t}</span>
          <span className="t-14r" style={{ width: 216 }}>
            {a}
          </span>
          <span className="t-14r" style={{ width: 200 }}>
            {b}
          </span>
          <span className="t-13r">내역 보기</span>
        </button>
      ))}
      <div className="row g12">
        <Button size="sm" onClick={() => go('/accounting/new')}>
          기타 수입·지출 추가
        </Button>
        <Button variant="secondary" size="sm" onClick={() => go('/products/bracelet?dialog=sale')}>
          제품 판매 기록
        </Button>
      </div>
    </AcLayout>
  )
}

/* AC-02 ~ AC-06 */
export function AccountingNew({ query }) {
  const [f, setF] = useState({ kind: '지출', item: '포장재 추가 구입', amount: '20,000', date: '2026.12.04', memo: '추가 포장재 구매' })
  const [state, setState] = useState('edit')
  const [ai, setAi] = useState(query.ai === '1' || query.ai === 'error')
  const [toast, setToast] = useState(null)
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  const amountBad = !/^[0-9,]+$/.test(f.amount.trim()) || Number(f.amount.replaceAll(',', '')) <= 0
  const saveRecord = () => {
    if (amountBad || !f.item.trim()) return setState('check')
    setState('saving')
    setTimeout(() => setState(f.item.includes('실패') ? 'failed' : 'saved'), 900)
  }
  if (state === 'saved')
    return (
      <AcLayout title="기록을 저장했어요." sub={`${f.kind} · ${f.item} · ${f.date}`}>
        <div className="card">
          <p className="t-18sb">{`${f.kind === '지출' ? '−' : '+'}${f.amount}원`}</p>
          <p className="t-14r">{f.memo || '메모 없음'}</p>
        </div>
        <div className="row g12">
          <Button size="sm" onClick={() => go('/accounting')}>
            정산으로 돌아가기
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setState('edit')}>
            새 기록 추가
          </Button>
        </div>
      </AcLayout>
    )
  return (
    <AcLayout
      title={state === 'failed' ? '기록을 저장하지 못했어요.' : ai ? '수입·지출을 기록해요.' : '기타 수입·지출을 기록해요.'}
      overlay={
        ai && (
          <AiPanel
            topic="정산 · 내역"
            request="포장 상자를 더 산 거예요. 내역 이름만 짧게 정리해 주세요."
            original={f.item}
            suggestion="포장 상자 추가 구입"
            fail={query.ai === 'error'}
            onApply={(v) => {
              set('item')(v)
              setAi(false)
              setToast('내역에 AI 수정안을 반영했어요.')
            }}
            onClose={() => setAi(false)}
          />
        )
      }
    >
      {state === 'failed' && (
        <div className="alert">
          <p className="t-14m">입력한 내용은 그대로 남아 있어요. 잠시 후 다시 저장해주세요.</p>
        </div>
      )}
      <div className="col g16" style={{ width: 900 }}>
        <FormField label="구분" value={f.kind} onChange={set('kind')} />
        <FormField label="내역(필수)" value={f.item} onChange={set('item')} invalid={state === 'check' && !f.item.trim()} />
        {!ai && (
          <div>
            <Button variant="text" size="sm" onClick={() => setAi(true)}>
              이 항목 AI 도움
            </Button>
          </div>
        )}
        <FormField
          label="금액(필수)"
          value={f.amount}
          onChange={set('amount')}
          invalid={state === 'check' && amountBad}
          hint={state === 'check' && amountBad ? '숫자로 된 금액을 입력해주세요.' : undefined}
        />
        <FormField label="날짜(필수)" value={f.date} onChange={set('date')} />
        <FormField label="메모" value={f.memo} onChange={set('memo')} />
        <div className="row g12">
          <Button size="sm" disabled={state === 'saving'} onClick={saveRecord}>
            {state === 'saving' ? '저장 중…' : state === 'failed' ? '다시 저장' : '기록 저장'}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setState(amountBad ? 'check' : 'edit')}>
            금액 오류 확인
          </Button>
          <Button variant="text" size="sm" onClick={() => go('/accounting')}>
            취소
          </Button>
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AcLayout>
  )
}

/* AC-07 · 08 · 09 · 10 · 11 · 12 · 13 판매 내역과 입금 */
export function AccountingSale({ query }) {
  const [paid, setPaid] = useState(100000)
  const [adding, setAdding] = useState(query.add === '1')
  const [amount, setAmount] = useState('50,000')
  const [date, setDate] = useState('2026.12.05')
  const [toast, setToast] = useState(null)
  const total = 150000
  const left = total - paid
  const n = Number(amount.replaceAll(',', '')) || 0
  const over = n > left || n <= 0
  return (
    <AcLayout title="칠보 컬러 팔찌 판매" sub="판매 S-1125-01 ↔ 정산 A-1125-01 · 판매 수량은 다시 차감하지 않아요.">
      <div className="row g16">
        {[
          ['판매 금액', won(total).replace('+', '')],
          ['받은 금액', won(paid)],
          ['남은 금액', `${left.toLocaleString('ko-KR')}원`],
        ].map(([t, v]) => (
          <div key={t} className="metric">
            <p className="t-13r">{t}</p>
            <p className="t-24sb">{v}</p>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 0, gap: 0 }}>
        {[
          ['판매일', '2026.11.25'],
          ['판매 수량', '5개 · 레드 / S'],
          ['거래처', '직접 판매'],
          ['입금 상태', left === 0 ? '입금 완료' : paid > 0 ? '일부 입금' : '미입금'],
        ].map(([l, v]) => (
          <div key={l} className="row g24" style={{ padding: '16px 24px', borderBottom: '1px solid var(--ax-border-subtle)' }}>
            <p className="t-14r c-secondary" style={{ width: 120 }}>
              {l}
            </p>
            <p className="t-14r">{v}</p>
          </div>
        ))}
      </div>
      {adding ? (
        <div className="card">
          <p className="t-18sb">입금 추가</p>
          <div className="row-top g16">
            <FormField label="입금액(필수)" value={amount} onChange={setAmount} invalid={over} hint={over ? `남은 금액 ${left.toLocaleString('ko-KR')}원 이하로 입력해주세요.` : undefined} style={{ flex: 1 }} />
            <FormField label="입금일(필수)" value={date} onChange={setDate} style={{ flex: 1 }} />
          </div>
          <div className="row g12">
            <Button
              size="sm"
              disabled={over}
              onClick={() => {
                setPaid((p) => p + n)
                setAdding(false)
                setToast('입금을 저장했어요.')
              }}
            >
              입금 저장
            </Button>
            <Button variant="text" size="sm" onClick={() => setAdding(false)}>
              취소
            </Button>
          </div>
        </div>
      ) : (
        <div className="row g12">
          <Button size="sm" disabled={left === 0} onClick={() => setAdding(true)}>
            입금 추가
          </Button>
          <Button variant="secondary" size="sm" onClick={() => go('/products/bracelet/history')}>
            판매 기록 보기
          </Button>
          <Button variant="text" size="sm" onClick={() => go('/accounting')}>
            정산으로 돌아가기
          </Button>
        </div>
      )}
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AcLayout>
  )
}

export function AccountingRecord() {
  const [edit, setEdit] = useState(false)
  const [f, setF] = useState({ item: '포장재 구입', amount: '35,000', date: '2026.12.02', memo: '박스·완충재' })
  const [toast, setToast] = useState(null)
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  return (
    <AcLayout title={f.item} sub={`지출 · ${f.date}`}>
      <div className="col g16" style={{ width: 900 }}>
        <FormField label="내역" value={f.item} onChange={edit ? set('item') : undefined} />
        <FormField label="금액" value={f.amount} onChange={edit ? set('amount') : undefined} />
        <FormField label="날짜" value={f.date} onChange={edit ? set('date') : undefined} />
        <FormField label="메모" value={f.memo} onChange={edit ? set('memo') : undefined} />
        <div className="row g12">
          {edit ? (
            <Button
              size="sm"
              onClick={() => {
                setEdit(false)
                setToast('기록을 수정했어요.')
              }}
            >
              수정 저장
            </Button>
          ) : (
            <Button size="sm" onClick={() => setEdit(true)}>
              기록 수정
            </Button>
          )}
          <Button variant="text" size="sm" onClick={() => go('/accounting')}>
            정산으로 돌아가기
          </Button>
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AcLayout>
  )
}
