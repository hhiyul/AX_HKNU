// HF-AI-02 AI가 참고하는 정보 — 대화별 참고 범위(/conversations/{id}/scope)와 프로젝트 AI 설정(PATCH /projects/{id})
// - 대화가 있으면: 이 대화에서 참고할 자료 종류를 고른다(scope.kinds). 제외 항목·고른 메시지는 그대로 둔다.
// - 프로젝트 전체: 웹 검색 사용, AI가 읽을 내 파일(file_refs), 함께 참고할 다른 프로젝트(chip_refs, 5개까지)
import { useState } from 'react'
import { getScope, saveScope } from '../api/chat.js'
import { useLoad } from '../api/client.js'
import { listFiles } from '../api/library.js'
import { updateProject } from '../api/workspace.js'
import { useWorkspace } from '../workspace.jsx'
import { Button, Choice, Dialog, LoadState } from './ui.jsx'

const KINDS = [
  ['project', '프로젝트 정보'], ['brand', '브랜드 정보'], ['product', '제품·상품기획'],
  ['document', '문서·산출물'], ['record', '참고 기록'], ['contact', '거래처'], ['task', '할 일'],
  ['ledger', '정산'], ['memo', '프로젝트 메모'], ['file', '내 파일'],
]
const MAX_CHIP_REFS = 5
const READABLE = /\.(txt|md|docx)$/i

const toggle = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x))

function Group({ title, help, children }) {
  return (
    <section className="settings-group">
      <p className="t-row-title">{title}</p>
      {help && <p className="t-ui c-body">{help}</p>}
      <div className="choice-row choice-row--tight">{children}</div>
    </section>
  )
}

export default function AiSettingsDialog({ conversationId, onClose }) {
  const ws = useWorkspace()
  const { brand, project } = ws
  const res = useLoad(async () => {
    const [files, scope] = await Promise.all([
      listFiles(project.id).catch(() => []),
      conversationId ? getScope(project.id, conversationId) : null,
    ])
    return { files: files.filter((f) => READABLE.test(f.file_name)), scope }
  }, [project.id, conversationId])

  const [search, setSearch] = useState(project.searchEnabled)
  const [fileRefs, setFileRefs] = useState(project.fileRefs)
  const [chipRefs, setChipRefs] = useState(project.chipRefs)
  const [kinds, setKinds] = useState(null) // null이면 불러온 값을 그대로 쓴다
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const scope = res.data?.scope
  const shownKinds = kinds ?? scope?.scope.kinds ?? []
  const others = ws.projects.filter((p) => p.id !== project.id)
  const projectChanged = search !== project.searchEnabled || !sameSet(fileRefs, project.fileRefs) || !sameSet(chipRefs, project.chipRefs)
  const scopeChanged = !!scope && kinds !== null && !sameSet(kinds, scope.scope.kinds)

  const save = async () => {
    setBusy(true)
    setError('')
    try {
      if (projectChanged) {
        ws.putProject(await updateProject(project.id, {
          revision: project.revision, search_enabled: search, file_refs: fileRefs, chip_refs: chipRefs,
        }))
      }
      if (scopeChanged) await saveScope(project.id, conversationId, { ...scope.scope, kinds }, scope.revision)
      onClose()
    } catch (err) {
      setBusy(false)
      setError(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 바뀌었어요. 창을 닫고 다시 열어주세요.' : err.message)
    }
  }

  return (
    <Dialog title="AI가 참고하는 정보" size="large" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button>
        <Button size={44} tone="ink" disabled={busy || (!projectChanged && !scopeChanged)} onClick={save}>저장</Button></>}>
      <p className="t-control">AI는 {brand?.name} · {project.name}의 자료를 참고해요. 다른 프로젝트는 아래에서 고른 것만 읽어요.</p>
      <LoadState res={res}>
        {conversationId && (
          <Group title="이 대화에서 참고할 자료" help="끈 종류는 이 대화의 다음 질문부터 AI가 읽지 않아요.">
            {KINDS.map(([k, label]) => (
              <Choice key={k} selected={shownKinds.includes(k)} onClick={() => setKinds((prev) => toggle(prev ?? scope?.scope.kinds ?? [], k))}>{label}</Choice>
            ))}
          </Group>
        )}
        <Group title="웹 검색" help="켜면 AI가 필요할 때 공개된 웹 정보를 찾아봐요. 프로젝트의 모든 대화에 적용돼요.">
          <Choice selected={search} onClick={() => setSearch(true)}>사용</Choice>
          <Choice selected={!search} onClick={() => setSearch(false)}>사용 안 함</Choice>
        </Group>
        <Group title="AI가 읽을 내 파일" help="TXT·MD·DOCX 파일만 읽어요. 파일은 문서 › 참고 자료에서 올릴 수 있어요.">
          {res.data?.files.map((f) => (
            <Choice key={f.id} selected={fileRefs.includes(f.id)} onClick={() => setFileRefs((prev) => toggle(prev, f.id))}>{f.file_name}</Choice>
          ))}
          {res.data && !res.data.files.length && <p className="t-ui c-body">읽을 수 있는 파일이 없어요.</p>}
        </Group>
        <Group title={`함께 참고할 다른 프로젝트 · ${chipRefs.length}/${MAX_CHIP_REFS}`} help="고른 프로젝트의 자료를 읽기만 하고 바꾸지 않아요.">
          {others.map((p) => {
            const selected = chipRefs.includes(p.id)
            return (
              <Choice key={p.id} selected={selected}
                onClick={() => setChipRefs((prev) => (prev.includes(p.id) || prev.length < MAX_CHIP_REFS ? toggle(prev, p.id) : prev))}>{p.name}</Choice>
            )
          })}
          {!others.length && <p className="t-ui c-body">다른 프로젝트가 없어요.</p>}
        </Group>
      </LoadState>
      {error && <p className="composer__errors" role="alert">{error}</p>}
    </Dialog>
  )
}
