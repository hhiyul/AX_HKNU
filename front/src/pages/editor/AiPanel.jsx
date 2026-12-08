// 문서 작성 화면 오른쪽 'AI 어시' (요청 → 답변 → 수정안 비교 · 할 일로 정리)
import { useEffect, useRef, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import { Button } from '../../ui/kit.jsx'
import { go } from '../../lib/router.js'

export default function AiPanel({ step, code, messages, busy, onSend, onCompare, onTask, onRetry }) {
  const [text, setText] = useState('')
  const end = useRef(null)
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' })
  }, [messages.length, busy])
  const send = (e) => {
    e.preventDefault()
    if (!text.trim() || busy) return
    onSend(text.trim())
    setText('')
  }
  return (
    <aside className="ed-ai" aria-label="AI 어시">
      <div className="ed-ai__head">
        <div className="ed-ai__title">
          <h2 className="t-16s">AI 어시</h2>
          <button type="button" className="ed-ai__refs" onClick={() => go('/docs/refs')}>
            참고 자료
          </button>
        </div>
        <p className="t-13r c-secondary">선택 항목 · {step.label}</p>
      </div>
      <div className="ed-ai__msgs" aria-live="polite">
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <p key={i} className="ed-ai__user t-14r">
              {m.text}
            </p>
          ) : m.error ? (
            <div key={i} className="ed-ai__answer">
              <p className="t-14r" role="alert">
                {m.text}
              </p>
              <div className="ed-row8">
                <Button variant="primary" disabled={busy} onClick={() => onRetry?.(m)}>
                  다시 시도
                </Button>
              </div>
            </div>
          ) : (
            <div key={i} className="ed-ai__answer">
              <div className="ed-ai__bubble">
                <p className="t-14r">{m.text}</p>
                <p className="t-13r">{m.refs}</p>
              </div>
              {code && <p className="t-14r">이 수정안은 {code}에 반영돼요.</p>}
              <div className="ed-row8">
                <Button variant="primary" onClick={onCompare}>
                  수정안 비교
                </Button>
                <Button onClick={onTask}>할 일로 정리</Button>
              </div>
            </div>
          ),
        )}
        {busy && (
          <p className="ed-ai__wait t-14r c-secondary">
            <LoaderCircle size={16} className="hf-spin" aria-hidden /> 내용을 정리하고 있어요.
          </p>
        )}
        <div ref={end} />
      </div>
      <form className="ed-ai__composer" onSubmit={send}>
        <textarea
          className="ed-ai__input"
          aria-label="AI에게 요청할 내용"
          placeholder="바꿀 내용을 입력하세요."
          value={text}
          rows={2}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e)
          }}
        />
        <Button type="submit" variant="primary" size="md" className="ed-ai__send" disabled={busy}>
          보내기
        </Button>
      </form>
    </aside>
  )
}
