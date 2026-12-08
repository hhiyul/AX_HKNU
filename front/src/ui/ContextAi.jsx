// 화면 곳곳의 'AI 도움' 옆 패널 (Figma 03A CONTEXTUAL AI & RETURN: 요청 → 비교 → 오류 → 반영).
// 다른 화면은 이렇게만 쓴다:
//   <ContextAiPanel open={open} onClose={() => setOpen(false)}
//     kind="product" | "sns" | "accounting" | "doc" | "schedule"
//     title="제품 소개 다듬기" field="제품 소개" original={text}
//     request="(선택) 요청 문장" projectId={store 프로젝트 id} context={[{ label, value }]}
//     onApply={(newText) => ...} />
// 서버 AI(/projects/:id/ai/suggest)가 수정안을 만든다. demo 모드에서만 예시 수정안(suggest 또는 아래 예시)을 보여 준다.
// 칸 바로 아래에 붙이는 작은 버전은 <InlineAi .../> (일정·정산 입력 창 안에서 쓴다).
import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Drawer, toast } from './overlay.jsx'
import { Button } from './kit.jsx'
import { aiSuggest } from '../api/ai.js'
import '../pages/ai/ai.css'

const KIND_LABEL = { product: '제품 기본 정보', sns: 'SNS 글', accounting: '정산', doc: '문서', schedule: '일정' }
const REQUESTS = {
  product: '이 뜻은 유지하고 조금 더 자연스럽게 정리해 주세요.',
  sns: '브랜드 말투는 유지하고 조금 더 읽기 쉽게 정리해 주세요.',
  accounting: '내역 이름만 짧게 정리해 주세요.',
  doc: '이 뜻은 유지하고 조금 더 자연스럽게 정리해 주세요.',
  schedule: '할 일을 구체적으로 정리해 주세요.',
}

// Figma 예시 문장은 Figma 수정안 그대로
const KNOWN = [
  ['일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.', '일상 옷차림에 작은 색의 포인트가 되는 칠보 팔찌를 만듭니다.'],
  ['완성 제품과 포장 상태를 함께 촬영해요.', '완성 제품 사진과 포장 상태 사진을 각각 촬영해요.'],
  ['포장재 추가 구입', '포장 상자 추가 구입'],
]
const EMPTY = {
  product: '일상 옷차림에 작은 색의 포인트가 되는 칠보 팔찌를 만듭니다.',
  sns: '오늘의 옷차림에 작은 색 하나를 더해보세요.',
  accounting: '포장 상자 추가 구입',
  doc: '제품의 특징과 제작 과정을 한눈에 볼 수 있게 정리했어요.',
  schedule: '완성 제품 사진과 포장 상태 사진을 각각 촬영해요.',
}

function exampleSuggest(text, kind) {
  const t = String(text || '').replace(/\s+/g, ' ').trim()
  if (!t) return EMPTY[kind] || EMPTY.doc
  const known = KNOWN.find(([a]) => a === t)
  if (known) return known[1]
  let s = t
    .replace(/일상의 /g, '일상 ')
    .replace(/을 더할 수 있는/g, '의 포인트가 되는')
    .replace(/할 수 있도록 하기 위해/g, '하려고')
    .replace(/것 같습니다/g, '것 같아요')
    .replace(/\s*,\s*/g, ', ')
  if (kind === 'accounting') s = s.replace(/[.。]$/, '').slice(0, 24)
  else if (!/[.!?요다]$/.test(s)) s = `${s}.`
  return s
}

export default function ContextAiPanel({ open, onClose, kind = 'doc', title = 'AI 도움', field, original, request, suggest, onApply, projectId, context }) {
  const [phase, setPhase] = useState('request') // request · loading · compare · error
  const [draft, setDraft] = useState('')
  const [why, setWhy] = useState('')

  // 열 때마다 요청 단계부터
  useEffect(() => {
    if (open) {
      setPhase('request')
      setDraft('')
      setWhy('')
    }
  }, [open])

  const ask = async () => {
    setPhase('loading')
    try {
      const r = await aiSuggest({
        projectId,
        kind,
        field: field || title,
        text: original || '',
        request: request || REQUESTS[kind],
        context,
        fallback: (t) => (suggest ? suggest(t) : exampleSuggest(t, kind)),
      })
      setDraft(r.text)
      setPhase('compare')
    } catch (e) {
      setWhy(e?.message || '')
      setPhase('error')
    }
  }

  const apply = () => {
    onApply?.(draft)
    toast('선택한 항목에 반영했어요. 저장해야 내용이 남아요.')
  }

  const heading = field ? `${KIND_LABEL[kind] || title} · ${field}` : title
  const status = {
    request: '지금 작성 중인 항목을 기준으로 문장을 정리할게요.',
    loading: '지금 작성 중인 항목을 기준으로 수정안을 만들고 있어요.',
    compare: '기존 글과 수정안을 비교하고, 반영할 내용을 골라 주세요.',
    error: `초안을 만들지 못했어요. ${why ? `${why} ` : ''}다시 시도하거나 직접 작성할 수 있어요.`,
  }[phase]

  return (
    <Drawer open={open} onClose={onClose} label={`AI 어시 · ${title}`} dim={false}>
      <div className="cai">
        <div className="cai__head">
          <p className="t-16s">AI 어시</p>
        </div>
        <div className="cai__body">
          <p className="t-18s">{heading}</p>
          <p className="t-14r">{request || REQUESTS[kind] || REQUESTS.doc}</p>
          <p className="t-14r" role={phase === 'error' ? 'alert' : 'status'} aria-live="polite">
            {status}
          </p>
          {phase === 'compare' && (
            <div className="cai__compare">
              <p className="t-14s">기존 내용</p>
              <p className="t-14r">{original?.trim() ? original : '아직 입력한 내용이 없어요.'}</p>
              <p className="t-14s">AI 수정안</p>
              <p className="t-14r">{draft}</p>
            </div>
          )}
          <div>
            {phase === 'compare' ? (
              <Button variant="primary" onClick={apply}>
                선택 항목에 반영
              </Button>
            ) : (
              <Button variant="primary" loading={phase === 'loading'} disabled={phase === 'loading'} onClick={ask}>
                {phase === 'error' ? '다시 시도' : '제안 받기'}
              </Button>
            )}
          </div>
          <div>
            <Button onClick={onClose}>취소하고 돌아가기</Button>
          </div>
          <p className="t-13r">선택한 항목에만 반영해요. 다른 입력값과 소속은 그대로 유지해요.</p>
        </div>
      </div>
    </Drawer>
  )
}

// 입력 창 안에 붙는 작은 'AI 도움': 버튼 → 수정안 → 반영/닫기. 반영 뒤에는 그 창에서 저장해야 남는다.
export function InlineAi({ kind, field, text, request, context, projectId, onApply, label = 'AI 도움', disabled }) {
  const [phase, setPhase] = useState('idle') // idle · loading · compare · error
  const [draft, setDraft] = useState('')
  const [why, setWhy] = useState('')

  const ask = async () => {
    setPhase('loading')
    try {
      const r = await aiSuggest({ projectId, kind, field, text, request: request || REQUESTS[kind], context, fallback: (t) => exampleSuggest(t, kind) })
      setDraft(r.text)
      setPhase('compare')
    } catch (e) {
      setWhy(e?.message || '')
      setPhase('error')
    }
  }

  return (
    <div className="cai-inline">
      {phase !== 'compare' && (
        <Button size="sm" icon={Sparkles} className="cai-inline__btn" loading={phase === 'loading'} disabled={disabled || phase === 'loading'} onClick={ask}>
          {phase === 'error' ? '다시 시도' : label}
        </Button>
      )}
      <p className="sr-only" role="status" aria-live="polite">
        {phase === 'loading' ? `${field} 수정안을 만들고 있어요.` : phase === 'compare' ? `${field} 수정안이 준비됐어요.` : ''}
      </p>
      {phase === 'error' && (
        <p className="cai-inline__err t-13r" role="alert">
          수정안을 만들지 못했어요. {why}
        </p>
      )}
      {phase === 'compare' && (
        <div className="cai-inline__box">
          <p className="t-13r c-secondary">AI 수정안 · {field}</p>
          <p className="cai-inline__text t-14r">{draft}</p>
          <div className="cai-inline__acts">
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                onApply?.(draft)
                setPhase('idle')
                toast('수정안을 넣었어요. 저장해야 내용이 남아요.')
              }}
            >
              반영
            </Button>
            <Button size="sm" onClick={() => setPhase('idle')}>
              닫기
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
