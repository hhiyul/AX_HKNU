// PAI · SAI · AAI 0~3 · AX / HF / AI context panel (480) — REQUEST → COMPARE | ERROR → APPLIED
import { useState } from 'react'
import { Button } from './ui.jsx'

/*
 * topic: 패널 제목 (예: '정산 · 내역')
 * request: 사용자가 요청한 내용
 * original / suggestion: 기존 내용 · AI 수정안 (샘플)
 * fail: true면 첫 요청을 실패 상태로 보여준다 (?ai=error)
 */
export function AiPanel({ topic, request, original, suggestion, fail = false, initial = 'request', onApply, onClose }) {
  const [state, setState] = useState(initial)
  const [failed, setFailed] = useState(fail)
  const ask = () => {
    setState('loading')
    setTimeout(() => {
      if (failed) {
        setFailed(false)
        setState('error')
      } else setState('compare')
    }, 700)
  }
  return (
    <aside className="ai-panel" aria-label="AI COLLABORATION">
      <header className="ai-panel__head">
        <p className="en t-16sb" style={{ letterSpacing: '0.32px' }}>
          AI COLLABORATION
        </p>
      </header>
      <div className="ai-panel__body">
        <p className="t-18sb">{topic}</p>
        <p className="t-14r">{request}</p>
        {state === 'request' && (
          <>
            <p className="t-14r">지금 작성 중인 항목을 기준으로 문장을 정리할게요.</p>
            <div>
              <Button onClick={ask}>제안 받기</Button>
            </div>
          </>
        )}
        {state === 'loading' && <p className="t-14r c-secondary">수정안을 준비하고 있어요…</p>}
        {state === 'compare' && (
          <>
            <p className="t-14r">기존 글과 수정안을 비교하고, 반영할 내용을 골라 주세요.</p>
            <div className="col g8">
              <p className="t-14sb">기존 내용</p>
              <p className="t-14r">{original}</p>
            </div>
            <div className="col g8">
              <p className="t-14sb">AI 수정안</p>
              <p className="t-14r">{suggestion}</p>
            </div>
            <div>
              <Button onClick={() => onApply(suggestion)}>선택 항목에 반영</Button>
            </div>
          </>
        )}
        {state === 'error' && (
          <>
            <p className="t-14r">초안을 만들지 못했어요. 다시 시도하거나 직접 작성할 수 있어요.</p>
            <div>
              <Button onClick={ask}>다시 시도</Button>
            </div>
          </>
        )}
        <div>
          <Button variant="secondary" onClick={onClose}>
            취소하고 돌아가기
          </Button>
        </div>
        <p className="t-13r">선택한 항목에만 반영해요. 다른 입력값과 소속은 그대로 유지해요.</p>
      </div>
    </aside>
  )
}
