// 문서 작성 도움 창: 문서 점검(HF-DOC-18) · 항목별 AI 참고 자료(assist-context)
import { useState } from 'react'
import { useLoad } from '../api/client.js'
import { getAssistContext, inspectDoc, saveAssistContext } from '../api/docs.js'
import { listItems } from '../api/items.js'
import { listProducts } from '../api/products.js'
import { useWorkspace } from '../workspace.jsx'
import { Button, Choice, Dialog, Field, LoadState } from './ui.jsx'

const ISSUE_LABEL = {
  REQUIRED_EMPTY: '필수 항목 비어 있음',
  UNCONFIRMED: '확인 필요 표시',
  UNSAVED_DRAFT: '저장 안 한 임시 입력',
  UNREVIEWED: '검토 전',
  SOURCE_UNAVAILABLE: '제품 원본 없음',
  SOURCE_CHANGED: '제품 정보 바뀜',
}
const MAX_REFERENCES = 20

// 저장된 버전만 검사한다. AI를 부르지 않는다.
export function InspectionDialog({ doc, onJump, onClose }) {
  const { project } = useWorkspace()
  const res = useLoad(() => inspectDoc(project.id, doc.id), [project.id, doc.id])
  const issues = res.data?.issues || []
  const titleOf = (id) => doc.sections.find((s) => s.section_id === id)?.title || id
  return (
    <Dialog title="문서 점검" size="medium" onClose={onClose} actions={<Button size={44} onClick={onClose}>닫기</Button>}>
      <p className="t-ui c-body">저장된 내용만 검사해요. 금액 합계나 사실 여부는 직접 확인해주세요.</p>
      <LoadState res={res}>
        <div className="trash-list">
          {issues.map((issue, i) => (
            <div key={`${issue.code}-${issue.section_id || issue.source_key}-${i}`} className="trash-row">
              <div className="table__identity table__grow">
                <p className="t-control">{issue.section_id ? `${issue.section_id} · ${titleOf(issue.section_id)}` : '선택한 제품'}</p>
                <p className="t-ui c-body">{ISSUE_LABEL[issue.code] || issue.code} · {issue.message}</p>
              </div>
              {issue.section_id && <Button onClick={() => { onJump(issue.section_id); onClose() }}>이동</Button>}
            </div>
          ))}
          {res.data && !issues.length && <p className="t-control table__empty">고칠 점이 없어요. 검토하기로 넘어가도 돼요.</p>}
        </div>
      </LoadState>
    </Dialog>
  )
}

const refKey = (r) => `${r.type}:${r.id ?? ''}`

// 이 항목의 AI가 참고할 자료를 고른다. 고르지 않으면 프로젝트 정보와 문서의 다른 항목을 참고한다.
export function AssistContextDialog({ doc, sectionId, onClose, onSaved }) {
  const { project, brand } = useWorkspace()
  const res = useLoad(async () => {
    const [context, plans, records] = await Promise.all([
      getAssistContext(project.id, doc.id, sectionId),
      listProducts(project.id).catch(() => []),
      listItems(project.id, 'record').catch(() => []),
    ])
    return { context, plans, records }
  }, [project.id, doc.id, sectionId])
  const [picked, setPicked] = useState(null) // [{ type, id }] — null이면 불러온 값
  const [note, setNote] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const context = res.data?.context
  const loaded = context?.references || []
  const refs = picked ?? loaded.filter((r) => r.type !== 'note')
  const noteText = note ?? (loaded.find((r) => r.type === 'note')?.text || '')
  const has = (type, id) => refs.some((r) => refKey(r) === refKey({ type, id }))
  // 빠르게 여러 번 눌러도 앞의 선택이 사라지지 않게 직전 값에서 바꾼다.
  const toggle = (type, id) => setPicked((prev) => {
    const current = prev ?? loaded.filter((r) => r.type !== 'note')
    const key = refKey({ type, id })
    return current.some((r) => refKey(r) === key) ? current.filter((r) => refKey(r) !== key) : [...current, { type, id }]
  })
  const total = refs.length + (noteText.trim() ? 1 : 0)

  const save = async () => {
    setBusy(true)
    setError('')
    const references = [...refs.map(({ type, id }) => ({ type, id })), ...(noteText.trim() ? [{ type: 'note', text: noteText.trim() }] : [])]
    try {
      await saveAssistContext(project.id, doc.id, sectionId, references, context.scope, context.revision)
      onSaved?.()
      onClose()
    } catch (err) {
      setBusy(false)
      setError(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 바뀌었어요. 창을 닫고 다시 열어주세요.' : err.message)
    }
  }

  const others = doc.sections.filter((s) => s.section_id !== sectionId && s.text)
  return (
    <Dialog title="AI가 참고할 자료" size="large" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button>
        <Button size={44} tone="ink" disabled={busy || !context || total > MAX_REFERENCES} onClick={save}>저장</Button></>}>
      <p className="t-ui c-body">이 항목({sectionId})의 AI 도움에만 적용돼요. 고른 자료 {total}/{MAX_REFERENCES}</p>
      <LoadState res={res}>
        <section className="settings-group">
          <p className="t-row-title">브랜드</p>
          <div className="choice-row choice-row--tight">
            <Choice selected={has('brand', brand?.id)} onClick={() => toggle('brand', brand?.id)}>{brand?.name || '연결 브랜드'}</Choice>
          </div>
        </section>
        <section className="settings-group">
          <p className="t-row-title">이 문서의 다른 항목</p>
          <div className="choice-row choice-row--tight">
            {others.map((s) => <Choice key={s.section_id} selected={has('section', s.section_id)} onClick={() => toggle('section', s.section_id)}>{s.section_id} · {s.title}</Choice>)}
            {!others.length && <p className="t-ui c-body">저장한 다른 항목이 없어요.</p>}
          </div>
        </section>
        <section className="settings-group">
          <p className="t-row-title">상품 기획</p>
          <div className="choice-row choice-row--tight">
            {res.data?.plans.map((p) => <Choice key={p.id} selected={has('product', p.id)} onClick={() => toggle('product', p.id)}>{p.name}</Choice>)}
            {res.data && !res.data.plans.length && <p className="t-ui c-body">작성한 기획 항목이 없어요.</p>}
          </div>
        </section>
        <section className="settings-group">
          <p className="t-row-title">참고 기록</p>
          <div className="choice-row choice-row--tight">
            {res.data?.records.map((r) => <Choice key={r.key} selected={has('record', r.key)} onClick={() => toggle('record', r.key)}>{r.title || '제목 없는 기록'}</Choice>)}
            {res.data && !res.data.records.length && <p className="t-ui c-body">저장한 참고 기록이 없어요.</p>}
          </div>
        </section>
        <Field id="assist-note" multiline label="직접 적은 메모 (선택)" placeholder="AI가 꼭 알았으면 하는 내용을 적어주세요." maxLength={5000}
          value={noteText} onChange={(e) => setNote(e.target.value)} />
      </LoadState>
      {error && <p className="composer__errors" role="alert">{error}</p>}
    </Dialog>
  )
}
