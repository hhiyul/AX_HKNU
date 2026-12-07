// AI 어시: AI-01 시작 · AI-02 참고 정보 · AI-03 새 대화 · AI-04 대화 · AI-09/09A/10 생성 상태
// AI-11 참고 범위 · AI-12 전체 대화 · AI-13~15 할 일 등록 · AI-21 복사 · AI-23 참고 자료 · AI-24 다음 작업 · AI-25 지난 대화 보기
// 백엔드: /conversations · /messages · /runs(SSE). 새 대화는 대화를 만들고 실행을 시작한 뒤 /chat/c/{id}?run={runId} 에서 진행을 따라간다.
import { useCallback, useEffect, useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { useProject, useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { SCOPE_KINDS, failText, fileUrl, getScope, listConversations, listMessages, runError, saveScope, startConversation, startRun, useRun } from '../api/chat.js'
import { listProducts } from '../api/products.js'
import { uploadFile } from '../api/library.js'
import { createTask, today } from '../api/tasks.js'
import { inline, lineKind, plainText } from '../lib/aiText.jsx'
import { AppShell } from '../components/Shell.jsx'
import { Button, FormField, Icon, Modal, ModalHead, Toast } from '../components/ui.jsx'

/* ── 공통 ── */
const LOADING = '불러오는 중이에요…'

const fmtDate = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}
const convDate = (c) => fmtDate(c?.last_message_at || c?.updated_at || c?.created_at)
const convTitle = (c) => c?.title || '새 대화'

function RichText({ text, className = 't-16r' }) {
  const lines = String(text || '').replace(/\r/g, '').split('\n')
  return (
    <div className="col" style={{ gap: 2, wordBreak: 'keep-all' }}>
      {lines.map((raw, i) => {
        const l = lineKind(raw)
        if (l.type === 'skip') return null
        if (l.type === 'gap') return <span key={i} style={{ height: 10 }} />
        if (l.type === 'head') return <p key={i} className="t-16sb">{inline(l.text)}</p>
        if (l.type === 'bullet') {
          return (
            <p key={i} className={className} style={{ paddingLeft: l.nested ? 20 : 0 }}>
              {'• '}
              {inline(l.text)}
            </p>
          )
        }
        return (
          <p key={i} className={className} style={{ whiteSpace: 'pre-wrap' }}>
            {inline(l.text)}
          </p>
        )
      })}
    </div>
  )
}

/* ── 오른쪽 패널 ── */
const CAPABILITIES = [
  ['자료 찾기', '제품·문서·참고 자료에서 필요한 기록 찾기'],
  ['요약·비교하기', '긴 메모와 여러 조건을 간단하게 정리하기'],
  ['소개 문구 다듬기', '제품 특징과 제작 의도가 드러나게 고치기'],
  ['펀딩·SNS 초안 만들기', '등록한 정보를 바탕으로 글의 초안 준비하기'],
  ['다음 할 일 정리하기', '준비할 일과 확인할 조건을 목록으로 만들기'],
  ['일정으로 연결하기', '제안한 내용과 날짜를 확인하고 직접 등록하기'],
]

function CapabilityPanel() {
  const project = useProject()
  return (
    <aside className="chat-side">
      <p className="t-14r c-secondary">현재 프로젝트</p>
      <div className="col g8">
        <p className="t-18sb">{project.name}</p>
        <p className="t-16r c-secondary">제품·문서·참고 자료를 바탕으로 답변해요. 참고 범위는 입력창에서 바꿀 수 있어요.</p>
      </div>
      <span className="hr" style={{ background: 'var(--ax-border-default)' }} />
      <div className="col" style={{ gap: 20 }}>
        <p className="t-18sb">AI에게 요청할 수 있는 일</p>
        {CAPABILITIES.map(([t, d]) => (
          <div key={t} className="col g8">
            <p className="t-18sb">{t}</p>
            <p className="t-14r c-secondary">{d}</p>
          </div>
        ))}
      </div>
      <p className="t-14r c-secondary">답변에 사용한 자료는 답변 아래에서 확인해요.</p>
    </aside>
  )
}

function HistoryPanel({ convs, current, onPreview }) {
  const project = useProject()
  const rows = (convs || []).filter((c) => c.message_count > 0 || c.id === current)
  return (
    <aside className="chat-side" style={{ height: 671 }}>
      <div className="col g8">
        <p className="t-14r c-secondary">현재 프로젝트</p>
        <p className="t-16sb">{project.name}</p>
      </div>
      <span className="hr" />
      <div className="row g16" style={{ height: 44 }}>
        <p className="t-18sb grow">지난 대화</p>
        <Button variant="secondary" size="xs" onClick={() => go('/chat/all')}>
          전체 대화 보기
        </Button>
      </div>
      <div className="col g8 grow" style={{ overflow: 'hidden' }}>
        {!convs && <p className="t-14r c-secondary">{LOADING}</p>}
        {convs && rows.length === 0 && <p className="t-14r c-secondary">아직 나눈 대화가 없어요.</p>}
        {rows.map((c) => (
          <button
            key={c.id}
            type="button"
            className="history-link"
            aria-current={c.id === current ? 'true' : undefined}
            onClick={() => (onPreview && c.id !== current ? onPreview(c) : go(`/chat/c/${c.id}`))}
          >
            {convTitle(c)}
          </button>
        ))}
      </div>
      <p className="t-14r c-secondary">제목을 누르면 이전 대화를 이어갈 수 있어요.</p>
    </aside>
  )
}

/* ── 사진 첨부: 고르면 바로 올리고(참고 자료에 남는다), 보낼 때 asset_ids로 넘긴다. AI는 한 메시지에 4장까지 본다. ── */
const MAX_PHOTOS = 4
const PHOTO_TYPES = ['image/png', 'image/jpeg', 'image/webp']
function usePhotos(projectId) {
  const [items, setItems] = useState([]) // { key, url, id?, name, failed? }
  const [error, setError] = useState('')
  const add = async (files) => {
    setError('')
    const room = MAX_PHOTOS - items.length
    const picked = [...files].filter((f) => PHOTO_TYPES.includes(f.type))
    if (picked.length < files.length) setError('사진은 PNG·JPG·WebP만 붙일 수 있어요.')
    if (picked.length > room) setError(`사진은 한 번에 ${MAX_PHOTOS}장까지 붙일 수 있어요.`)
    const big = picked.slice(0, room).filter((f) => f.size > 2 * 1024 * 1024)
    if (big.length) setError('사진은 한 장에 2MB까지 붙일 수 있어요.')
    const ok = picked.slice(0, room).filter((f) => f.size <= 2 * 1024 * 1024)
    const fresh = ok.map((f) => ({ key: crypto.randomUUID(), url: URL.createObjectURL(f), name: f.name, file: f }))
    setItems((cur) => [...cur, ...fresh])
    for (const it of fresh) {
      try {
        const asset = await uploadFile(it.file, { projectId })
        setItems((cur) => cur.map((x) => (x.key === it.key ? { ...x, id: asset.id } : x)))
      } catch (err) {
        setError(err.message)
        setItems((cur) => cur.filter((x) => x.key !== it.key))
        URL.revokeObjectURL(it.url)
      }
    }
  }
  const remove = (key) =>
    setItems((cur) => {
      const it = cur.find((x) => x.key === key)
      if (it) URL.revokeObjectURL(it.url)
      return cur.filter((x) => x.key !== key)
    })
  const clear = () => {
    items.forEach((x) => URL.revokeObjectURL(x.url))
    setItems([])
    setError('')
  }
  return { items, ids: items.filter((x) => x.id).map((x) => x.id), uploading: items.some((x) => !x.id), error, add, remove, clear }
}

/* ── 입력창 (Pinned chat composer) ── */
function Composer({ placeholder, value, onChange, onSend, onScope, scopeLabel = '모든 자료 참고', busy, disabled, onStop, error, photos, noFiles }) {
  const fileRef = useRef(null)
  const ready = value.trim().length > 0 && !disabled && !photos?.uploading
  const photoError = photos?.error || (photos?.items.length && noFiles ? '참고 범위에서 파일이 빠져 있어 AI가 사진을 보지 않아요. 참고 범위에 파일을 넣어주세요.' : '')
  return (
    <div className="composer-dock">
      <p className="t-14r" style={{ height: 20 }}>
        AI에게 질문하기
      </p>
      <div className="composer">
        {photos?.items.length > 0 && (
          <div className="row g8 wrap" aria-label="붙인 사진">
            {photos.items.map((p) => (
              <div key={p.key} className="chat-photo">
                <img src={p.url} alt={p.name} style={p.id ? undefined : { opacity: 0.5 }} />
                <button type="button" className="chat-photo__remove" aria-label={`${p.name} 빼기`} onClick={() => photos.remove(p.key)}>
                  <Icon name="x" size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
        <textarea
          className="composer__input"
          rows={2}
          maxLength={20000}
          aria-label="AI에게 질문하기"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              if (ready && !busy) onSend()
            }
          }}
        />
        <div className="row g8" style={{ height: 44 }}>
          <Button variant="secondary" icon="sliders-horizontal" onClick={onScope}>
            참고 범위
          </Button>
          {photos && (
            <>
              <Button variant="secondary" icon="image-plus" disabled={photos.items.length >= MAX_PHOTOS} onClick={() => fileRef.current?.click()}>
                사진
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept={PHOTO_TYPES.join(',')}
                multiple
                hidden
                onChange={(e) => {
                  const files = e.target.files
                  if (files?.length) photos.add(files)
                  e.target.value = ''
                }}
              />
            </>
          )}
          <p className="t-14r grow">{photos?.uploading ? '사진을 올리는 중이에요…' : scopeLabel}</p>
          {busy ? (
            <Button variant="secondary" onClick={onStop}>
              생성 중지
            </Button>
          ) : (
            <Button icon="send" disabled={!ready} onClick={onSend} className={ready ? '' : 'btn--send-off'}>
              {disabled ? '보내는 중…' : '보내기'}
            </Button>
          )}
        </div>
      </div>
      {error || photoError ? (
        <p className="field__error" role="alert">
          {error || photoError}
        </p>
      ) : (
        <p className="t-13r">AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.</p>
      )}
    </div>
  )
}

const scopeLabelOf = (kinds) =>
  !kinds || kinds.length === SCOPE_KINDS.length ? '모든 자료 참고' : kinds.length === 0 ? '자료 없이 대화' : '선택한 자료만 참고'

/* ── 대화 한 턴 ── */
function Answer({ m, onCopy, onSources }) {
  return (
    <div className="bubble-a">
      <RichText text={m.content} />
      {m.doc && (
        <div className="card card--r8" style={{ padding: 16, gap: 8 }}>
          <p className="t-16sb">{m.doc.title || '문서 초안'}</p>
          <p className="t-14r">{plainText(String(m.doc.content || '')).slice(0, 300)}</p>
        </div>
      )}
      {m.completion === 'PARTIAL' && <p className="t-14r c-secondary">생성을 멈춘 답변이에요. 여기까지의 내용은 보관돼요.</p>}
      {m.registered_tasks?.length > 0 && (
        <p className="t-14r c-accent">{`일정에 등록했어요: ${m.registered_tasks.map((t) => `${t.title}(${t.date})`).join(', ')}`}</p>
      )}
      {m.files?.length > 0 && (
        <div className="row wrap g8">
          {m.files.map((f) => (
            <a key={f.id} className="btn btn--secondary btn--sm" href={fileUrl(f.id)} download={f.file_name}>
              <Icon name="download" size={16} />
              {f.file_name}
            </a>
          ))}
        </div>
      )}
      <div className="row g8">
        <Button variant="text" size="xs" icon="copy" onClick={onCopy} style={{ padding: '0 8px' }}>
          복사
        </Button>
        {onSources && (
          <Button variant="text" size="xs" icon="file-search" onClick={onSources} style={{ padding: '0 8px' }}>
            참고 자료
          </Button>
        )}
      </div>
    </div>
  )
}

function Question({ text, photos = [] }) {
  return (
    <div className="col g8" style={{ alignItems: 'flex-end' }}>
      {photos.length > 0 && (
        <div className="row g8 wrap" style={{ justifyContent: 'flex-end' }}>
          {photos.map((src) => (
            <a key={src} className="chat-photo" href={src} target="_blank" rel="noreferrer">
              <img src={src} alt="붙인 사진" />
            </a>
          ))}
        </div>
      )}
      {text && <div className="bubble-q t-16r pre">{text}</div>}
    </div>
  )
}

/* ── 대화 위치 탐색 (AI-26 ~ 28) ── */
function PositionNavigator({ count, current, onJump, previews }) {
  const [hover, setHover] = useState(null)
  if (count < 2) return null
  return (
    <div className="pos-nav" onMouseLeave={() => setHover(null)}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          className="pos-nav__mark"
          aria-label={`${i + 1}번째 질문으로 이동`}
          aria-current={i === current ? 'true' : undefined}
          onMouseEnter={() => setHover(i)}
          onFocus={() => setHover(i)}
          onClick={() => onJump(i)}
        >
          <span />
        </button>
      ))}
      {hover !== null && previews[hover] && (
        <div className="pos-nav__preview" style={{ top: hover * 36 }}>
          <p className="t-14sb">{previews[hover].q}</p>
          <p className="t-13r c-secondary">{previews[hover].a.split('\n')[0]}</p>
        </div>
      )}
    </div>
  )
}

/* ── 대화상자들 ── */
function ContextDialog({ onClose }) {
  const { projectBrand } = useSession()
  const project = useProject()
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title="AI가 참고하는 자료" onClose={onClose} />
      <div className="card card--r8" style={{ padding: 16, gap: 4 }}>
        <p className="t-18sb">브랜드 정보</p>
        <p className="t-14r">{`${projectBrand?.name || '연결한 브랜드'} 소개 · 말투 · 공통 자료`}</p>
      </div>
      <div className="card card--r8" style={{ padding: 16, gap: 4 }}>
        <p className="t-18sb">{`프로젝트 자료 · ${project.name}`}</p>
        <p className="t-14r">
          프로젝트 목적·목표, 제품·옵션
          <br />
          문서·참고 자료, 할 일·정산
        </p>
      </div>
      <p className="t-13r">다른 프로젝트의 자료는 참고하지 않아요.</p>
    </Modal>
  )
}

const SCOPE_GROUPS = [
  ['브랜드 공통', [['브랜드 소개·말투·공통 자료', ['brand']]]],
  [
    '현재 프로젝트',
    [
      ['프로젝트 기본 정보·기획 메모', ['project', 'memo']],
      ['제품 정보', ['product']],
      ['문서 · 펀딩·사업계획서·SNS 글', ['document']],
      ['참고 자료 · 기록·파일·거래처', ['record', 'file', 'contact']],
      ['할 일·정산 기록', ['task', 'ledger']],
    ],
  ],
]
const SCOPE_ITEMS = SCOPE_GROUPS.flatMap(([, items]) => items)

// 대화가 있으면 그 대화의 참고 범위를 불러와 저장하고, 새 대화면 고른 값만 돌려준다(첫 메시지를 보낼 때 저장).
function ScopeDialog({ conversationId, kinds, onClose, onApplied }) {
  const project = useProject()
  const loaded = useLoad(() => (conversationId ? getScope(project.id, conversationId) : Promise.resolve(null)), [project.id, conversationId])
  const base = loaded.data?.scope?.kinds ?? kinds ?? SCOPE_KINDS
  const [picked, setPicked] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const on = picked ?? SCOPE_ITEMS.filter(([, ks]) => ks.some((k) => base.includes(k))).map(([label]) => label)
  const toggle = (x) => setPicked(on.includes(x) ? on.filter((y) => y !== x) : [...on, x])
  const apply = async () => {
    const next = SCOPE_ITEMS.filter(([label]) => on.includes(label)).flatMap(([, ks]) => ks)
    if (!conversationId) return onApplied(next)
    setSaving(true)
    setError('')
    try {
      const cur = loaded.data
      const saved = await saveScope(project.id, conversationId, { ...cur.scope, kinds: next }, cur.revision)
      onApplied(saved.scope.kinds)
    } catch (err) {
      setSaving(false)
      setError(err.status === 409 ? '다른 곳에서 참고 범위를 바꿨어요. 창을 닫고 다시 열어주세요.' : err.message)
    }
  }
  const ready = !conversationId || loaded.data
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="AI가 참고할 정보를 확인하세요." onClose={onClose}>
        AI가 답변할 때 참고할 자료를 선택하세요.
      </ModalHead>
      {loaded.loading && conversationId && <p className="t-14r">{LOADING}</p>}
      {loaded.error && <p className="field__error">{loaded.error.message}</p>}
      {ready &&
        SCOPE_GROUPS.map(([group, items]) => (
          <div key={group} className="col g8">
            <p className="t-16r">{group === '현재 프로젝트' ? `현재 프로젝트 · ${project.name}` : group}</p>
            {items.map(([x]) => (
              <label key={x} className="check-row">
                <input type="checkbox" className="checkbox" checked={on.includes(x)} onChange={() => toggle(x)} />
                <span className="t-16r">{x}</span>
              </label>
            ))}
          </div>
        ))}
      <p className="t-13r">선택한 범위는 다음 요청부터 적용돼요. 모두 해제하면 자료 없이 대화해요.</p>
      {error && <p className="field__error">{error}</p>}
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" icon="file-search" className="btn--regular" onClick={() => go('/docs/library')}>
          참고 자료 요약
        </Button>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button disabled={!ready || saving} onClick={apply}>
          {saving ? '적용하는 중…' : '선택한 범위 적용'}
        </Button>
      </div>
    </Modal>
  )
}

// 할 일 등록: 답변의 할 일 후보로 채우고, 고른 항목을 실제 일정에 등록한다.
function TaskDialog({ proposals, onClose, onDone }) {
  const project = useProject()
  const [rows, setRows] = useState(() => {
    const fromAi = (proposals || []).filter((p) => !p.task_id).map((p) => ({ on: true, text: p.title || '', date: p.suggested_date || '', proposalId: p.proposal_id }))
    return fromAi.length ? fromAi : [{ on: true, text: '', date: today() }]
  })
  const [saved, setSaved] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (i, k, v) => setRows((a) => a.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const picked = rows.filter((r) => r.on && r.text.trim())
  const missingDate = picked.some((r) => !r.date)
  const save = async () => {
    setBusy(true)
    setError('')
    const done = [...saved]
    try {
      for (const r of rows) {
        if (!r.on || !r.text.trim() || r.savedId) continue
        const t = await createTask(project.id, { title: r.text.trim(), date: r.date, ...(r.proposalId ? { source_proposal_id: r.proposalId } : {}) })
        done.push(t)
        setRows((a) => a.map((x) => (x === r ? { ...x, savedId: t.id } : x)))
      }
      onDone(done)
    } catch (err) {
      setSaved(done)
      setBusy(false)
      setError(done.length ? `${done.length}개는 등록했어요. 나머지는 등록하지 못했어요: ${err.message}` : err.message)
    }
  }
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="할 일 등록" onClose={onClose}>
        등록할 항목을 하나 이상 선택하고 내용과 날짜를 확인해주세요.
      </ModalHead>
      {rows.map((r, i) => (
        <div key={i} className="row g16" style={{ alignItems: 'flex-end' }}>
          <input
            type="checkbox"
            className="checkbox"
            aria-label={`${r.text || '할 일'} 선택`}
            style={{ marginBottom: 16 }}
            checked={r.on}
            disabled={!!r.savedId}
            onChange={(e) => set(i, 'on', e.target.checked)}
          />
          <FormField label="할 일 내용(필수)" value={r.text} onChange={(v) => set(i, 'text', v)} style={{ flex: 1 }} />
          <FormField label="날짜" type="date" value={r.date} onChange={(v) => set(i, 'date', v)} style={{ width: 176 }} />
        </div>
      ))}
      <div>
        <Button variant="text" size="xs" icon="plus" onClick={() => setRows((a) => [...a, { on: true, text: '', date: today() }])}>
          항목 추가
        </Button>
      </div>
      {missingDate && <p className="t-13r">날짜가 없는 항목은 날짜를 골라주세요.</p>}
      {error && <p className="field__error">{error}</p>}
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button icon="calendar-plus" disabled={!picked.length || missingDate || busy} onClick={save}>
          {busy ? '등록하는 중…' : '선택한 할 일 등록'}
        </Button>
      </div>
    </Modal>
  )
}

function TaskDoneDialog({ tasks, onClose }) {
  return (
    <Modal width={480} radius={8} onClose={onClose}>
      <h2 className="t-24sb">할 일을 등록했어요.</h2>
      {tasks.map((t) => (
        <p key={t.id} className="t-16r">{`${t.title} · ${String(t.date || '').replaceAll('-', '.')}`}</p>
      ))}
      <p className="t-16r">일정에서 확인하고 수정할 수 있어요.</p>
      <div className="row g8" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" style={{ width: 120 }} onClick={onClose}>
          돌아가기
        </Button>
        <Button icon="l-calendar-days" onClick={() => go('/schedule')}>
          일정에서 확인
        </Button>
      </div>
    </Modal>
  )
}

const SOURCE_KIND = {
  product: ['제품 정보', '/products'],
  document: ['문서', '/docs'],
  record: ['참고 기록', '/docs/library'],
  file: ['파일', '/docs/library'],
  contact: ['거래처', '/docs/library'],
  memo: ['프로젝트 메모', '/home'],
  task: ['할 일', '/schedule'],
  ledger: ['정산 기록', '/accounting'],
  brand: ['브랜드 정보', '/brand/basic'],
  project: ['프로젝트 정보', '/home'],
  message: ['이전 대화', null],
}

function SourcesDialog({ sources, onClose }) {
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="답변 참고 자료" onClose={onClose}>
        {'답변에 사용한 자료와 확인한 내용을 함께 보세요.\n답변 작성 당시의 참고 자료이며, 현재 기록과 다를 수 있어요.'}
      </ModalHead>
      {sources.length === 0 && <p className="t-16r">이 답변에 따로 기록된 참고 자료가 없어요. 프로젝트 기본 정보를 바탕으로 답했어요.</p>}
      <div className="col g16 scroll-y" style={{ maxHeight: 480 }}>
        {sources.map((s) => {
          const [label, to] = SOURCE_KIND[s.kind] || ['자료', null]
          return (
            <div key={s.key} className="card card--r8" style={{ padding: 16 }}>
              <p className="t-18sb">{s.title || label}</p>
              <p className="t-14r">{`${label}${s.status === 'read' ? ' · 확인한 자료' : s.status === 'partial' ? ' · 일부만 확인' : ''}`}</p>
              {to && (
                <div>
                  <Button variant="secondary" onClick={() => go(to)}>
                    원본 보기
                  </Button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Modal>
  )
}

function MoreDialog({ conversationId, onClose }) {
  const items = [
    ['펀딩 문서 만들기', '제품을 선택하고, 기록된 정보를 바탕으로 항목별\n로 작성해요.', '제품 선택', '/docs/new/funding'],
    ['SNS 글 작성', '목적·말투·길이를 정하고, 제품 소개글과 게시 이미\n지를 준비해요.', 'SNS 글 작성', `/chat/sns${conversationId ? `?conv=${conversationId}` : ''}`],
  ]
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="이 답변으로 다음 작업" onClose={onClose}>
        대화의 내용을 필요한 문서 작업으로 이어가세요.
      </ModalHead>
      {items.map(([t, d, a, to]) => (
        <button key={t} type="button" className="card card--r8 action-card" onClick={() => go(to)}>
          <p className="t-18sb">{t}</p>
          <p className="t-16r pre">{d}</p>
          <span className="row g8 t-14sb c-accent" style={{ alignSelf: 'flex-end' }}>
            {a}
            <Icon name="arrow-right" size={20} />
          </span>
        </button>
      ))}
    </Modal>
  )
}

export function PastConversationDialog({ conv, onClose }) {
  const project = useProject()
  const res = useLoad(() => listMessages(project.id, conv.id), [project.id, conv.id])
  const msgs = res.data || []
  const lastA = [...msgs].reverse().find((m) => m.role === 'ASSISTANT')
  const lastQ = lastA ? [...msgs.slice(0, msgs.indexOf(lastA))].reverse().find((m) => m.role === 'USER') : [...msgs].reverse().find((m) => m.role === 'USER')
  const refs = (lastA?.source_manifest || []).map((s) => s.title).filter(Boolean).slice(0, 3)
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title={convTitle(conv)} onClose={onClose} />
      <p className="t-14r" style={{ marginTop: -8 }}>{`${convDate(conv)} · 메시지 ${conv.message_count}개`}</p>
      {res.loading && <p className="t-14r">{LOADING}</p>}
      {res.error && <p className="field__error">{res.error.message}</p>}
      {lastQ && (
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <div className="bubble-q col g8" style={{ width: 560 }}>
            <p className="t-14r">내 질문</p>
            <p className="t-16r pre">{lastQ.content}</p>
          </div>
        </div>
      )}
      {lastA && (
        <div className="col g8 scroll-y" style={{ padding: 16, borderRadius: 8, background: 'var(--ax-bg-subtle)', maxHeight: 320 }}>
          <p className="t-14r">AI 답변</p>
          <RichText text={lastA.content} />
          {refs.length > 0 && <p className="t-14r">{`참고 자료 · ${refs.join(', ')}`}</p>}
        </div>
      )}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <Button icon="messages-square" onClick={() => go(`/chat/c/${conv.id}`)}>
          이 대화 이어서 하기
        </Button>
      </div>
    </Modal>
  )
}

/* ── 채팅 화면 틀 ── */
const TOPICS = ['전체', '촬영', '펀딩', 'SNS', '제작·발주', '사업계획·브랜드']
const TOPIC_WORDS = {
  촬영: ['촬영', '사진', '컷'],
  펀딩: ['펀딩', '리워드', '후원'],
  SNS: ['SNS', 'sns', '인스타', '게시', '해시태그'],
  '제작·발주': ['제작', '발주', '공방', '포장', '납기', '재고'],
  '사업계획·브랜드': ['사업계획', '브랜드', '지원사업'],
}
const matchTopic = (c, topic) => topic === '전체' || TOPIC_WORDS[topic].some((w) => `${c.title || ''} ${c.preview || ''}`.includes(w))

/* GLOBAL / 지난 대화 패널 */
function PastDrawer({ onClose }) {
  const project = useProject()
  const res = useLoad(() => listConversations(project.id), [project.id])
  const [topic, setTopic] = useState('전체')
  const rows = (res.data || []).filter((c) => c.message_count > 0 && matchTopic(c, topic))
  return (
    <div className="drawer-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="drawer" role="dialog" aria-label="지난 대화">
        <div className="row between">
          <h2 className="t-24sb">지난 대화</h2>
          <Button variant="text" size="xs" onClick={onClose}>
            닫기
          </Button>
        </div>
        <div className="col g8">
          <p className="t-13r">주제로 대화 찾기</p>
          <div className="row wrap g8" style={{ rowGap: 12 }}>
            {TOPICS.map((t) => (
              <button key={t} type="button" className="topic-chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        {res.data && <p className="t-13r">{`${topic === '전체' ? '전체 대화' : topic} ${rows.length}개`}</p>}
        <div className="col grow scroll-y">
          {res.loading && <p className="t-14r">{LOADING}</p>}
          {res.error && <p className="field__error">{res.error.message}</p>}
          {res.data && rows.length === 0 && <p className="t-14r c-secondary">{topic === '전체' ? '아직 나눈 대화가 없어요.' : '이 주제의 대화가 없어요.'}</p>}
          {rows.map((c) => (
            <button key={c.id} type="button" className="drawer-row" onClick={() => go(`/chat/c/${c.id}`)}>
              <span className="row between">
                <span className="t-14r">{convTitle(c)}</span>
                <span className="t-14r">{convDate(c)}</span>
              </span>
              <span className="t-13r c-secondary">{plainText(c.preview)}</span>
            </button>
          ))}
        </div>
        <Button variant="secondary" block onClick={() => go('/chat/all')}>
          전체 대화 보기
        </Button>
      </aside>
    </div>
  )
}

function ChatHeader({ title, withNew, noContext }) {
  const [dialog, setDialog] = useState(null)
  return (
    <header className="chat-head">
      <h1 className="t-30b grow">{title}</h1>
      {!noContext && (
        <Button variant="secondary" icon="file-search" onClick={() => setDialog('context')}>
          참고 정보
        </Button>
      )}
      <Button variant="secondary" icon="messages-square" style={{ padding: '0 12px' }} onClick={() => setDialog('past')}>
        지난 대화
      </Button>
      {withNew && (
        <Button variant="secondary" icon="message-square-plus" style={{ padding: '0 12px' }} onClick={() => go('/chat/new')}>
          새 대화
        </Button>
      )}
      {dialog === 'context' && <ContextDialog onClose={() => setDialog(null)} />}
      {dialog === 'past' && <PastDrawer onClose={() => setDialog(null)} />}
    </header>
  )
}

/* AI-03 · AI-01 새 대화 — 첫 메시지를 보내면 대화를 만들고 답변 생성을 시작한다. */
export function ChatNew({ query = {} }) {
  const project = useProject()
  const start = query.from === 'product'
  const [draft, setDraft] = useState(query.q || '')
  const [kinds, setKinds] = useState(SCOPE_KINDS)
  const photos = usePhotos(project.id)
  const [scope, setScope] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const products = useLoad(() => (start ? listProducts(project.id) : Promise.resolve([])), [project.id, start])
  const list = products.data || []
  const product = list.find((p) => p.id === query.product) || list.find((p) => p.status === 'registered') || list[0]

  const send = async (text) => {
    const t = (text ?? draft).trim()
    if (!t || busy) return
    setBusy(true)
    setError('')
    try {
      const { conversation, runId } = await startConversation(project.id, t, { kinds, assetIds: photos.ids })
      go(`/chat/c/${conversation.id}?run=${runId}`)
    } catch (err) {
      setBusy(false)
      setError(runError(err))
    }
  }
  const PRESETS = [
    ['file-search', '참고 자료에서 확인할 내용만 찾아줘'],
    ['message-square-plus', '제품 소개를 더 짧고 쉽게 다듬어줘'],
    ['list-checks', '이 제품의 특징과 제작 의도를 정리해줘'],
  ]
  const productName = product?.name || '등록한 제품'
  return (
    <AppShell
      scope="project"
      active="chat"
      overlay={
        scope && (
          <ScopeDialog
            kinds={kinds}
            onClose={() => setScope(false)}
            onApplied={(k) => {
              setKinds(k)
              setScope(false)
            }}
          />
        )
      }
    >
      <div className="chat">
        <ChatHeader title="AI 어시" />
        <div className="chat-body">
          <div className="chat-main">
            <div className="chat-viewport scroll-y" style={start ? { justifyContent: 'flex-start' } : undefined}>
              {start ? (
                <div className="col g24" style={{ padding: '32px 32px 0', width: '100%' }}>
                  <div className="col g12">
                    <p className="t-24sb" style={{ fontSize: 24 }}>
                      제품으로 무엇을 준비할까요?
                    </p>
                    <p className="t-14r">{products.loading ? LOADING : `${productName} 정보로 초안을 만들거나, 필요한 할 일을 정리해요.`}</p>
                  </div>
                  <div className="row-top g12">
                    {[
                      ['펀딩 문서 만들기', '리워드와 제작 계획의 초안을 준비해요.', '제품 선택으로', () => go('/docs/new/funding')],
                      ['SNS 글 작성', '목적과 말투에 맞는 게시글을 준비해요.', 'SNS 초안 준비', () => go(`/chat/sns${product ? `?product=${product.id}` : ''}`)],
                      ['할 일 정리', '준비할 일을 확인하고 일정에 등록해요.', busy ? '보내는 중…' : '할 일 제안받기', () => send(`${productName}을 판매하기 위해 준비할 일을 할 일 후보로 정리해줘.`)],
                    ].map(([t, d, a, onClick]) => (
                      <button key={t} type="button" className="card card--r8 action-card grow" style={{ padding: 16, gap: 8, minHeight: 144 }} disabled={busy} onClick={onClick}>
                        <p className="t-18sb">{t}</p>
                        <p className="t-14r">{d}</p>
                        <span className="row g8 t-14sb c-accent" style={{ alignSelf: 'flex-end', marginTop: 'auto' }}>
                          {a}
                          <Icon name="arrow-right" size={20} />
                        </span>
                      </button>
                    ))}
                  </div>
                  <div>
                    <Button variant="secondary" size="sm" onClick={() => go(product ? `/products/${product.id}` : '/products')}>
                      제품 정보 보기
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="col g32 icenter" style={{ padding: '0 32px', width: '100%' }}>
                  <div className="col g8 center">
                    <p className="t-24sb">무엇을 도와드릴까요?</p>
                    <p className="t-16r">현재 프로젝트의 제품·문서·참고 자료를 바탕으로 답해드려요.</p>
                  </div>
                  <div className="col g8 icenter">
                    <p className="t-16sb" style={{ lineHeight: '26px' }}>
                      이런 요청도 가능해요
                    </p>
                    {PRESETS.map(([icon, text]) => (
                      <button key={text} type="button" className="preset" disabled={busy} onClick={() => send(text)}>
                        <Icon name={icon} size={20} />
                        <span className="t-14sb">{text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Composer
              placeholder="제품이나 작업에 관해 궁금한 점을 물어보세요."
              value={draft}
              onChange={setDraft}
              onSend={() => send()}
              onScope={() => setScope(true)}
              scopeLabel={scopeLabelOf(kinds)}
              disabled={busy}
              error={error}
              photos={photos}
              noFiles={!kinds.includes('file')}
            />
          </div>
          <CapabilityPanel />
        </div>
      </div>
    </AppShell>
  )
}

/* /chat: 가장 최근 대화로 이어가고, 대화가 없으면 새 대화 화면 · /chat/c/:id 대화 */
export function Conversation({ query = {}, id }) {
  if (!id) return <LatestConversation query={query} />
  return <ConversationView id={id} runId={query.run} />
}

function LatestConversation({ query }) {
  const project = useProject()
  const skip = !!query.q
  const res = useLoad(() => (skip ? Promise.resolve([]) : listConversations(project.id)), [project.id, skip])
  const latest = (res.data || []).find((c) => c.message_count > 0)
  useEffect(() => {
    // 뒤로 가기가 /chat 에 갇히지 않도록 기록을 바꿔 이동한다.
    if (latest) window.location.replace(`#/chat/c/${latest.id}`)
  }, [latest])
  if (res.loading || latest) {
    return (
      <AppShell scope="project" active="chat">
        <div className="chat">
          <ChatHeader title="AI 어시" />
          <p className="t-16r" style={{ padding: 32 }}>
            {LOADING}
          </p>
        </div>
      </AppShell>
    )
  }
  return <ChatNew query={query} />
}

function ConversationView({ id, runId }) {
  const project = useProject()
  const pid = project.id
  const load = useCallback(async () => {
    const [messages, convs] = await Promise.all([listMessages(pid, id), listConversations(pid)])
    return { messages, convs }
  }, [pid, id])
  const res = useLoad(load, [load])
  const run = useRun(pid)
  // { text, runId } 보내고 답을 기다리는 중. 주소로 넘어온 실행이면 처음부터 기다린다.
  const [pending, setPending] = useState(() => (runId ? { text: null, runId } : null))
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [draft, setDraft] = useState('')
  const [dialog, setDialog] = useState(null)
  const [toast, setToast] = useState('')
  const [preview, setPreview] = useState(null)
  const [current, setCurrent] = useState(null)
  const scope = useLoad(() => getScope(pid, id).catch(() => null), [pid, id])
  const photos = usePhotos(pid)
  const refs = useRef([])
  const bottom = useRef(null)
  const hideToast = useCallback(() => setToast(''), [])

  // useLoad의 setData는 렌더마다 새로 만들어지므로 ref로 들고 있는다(실행을 다시 따라가지 않게).
  const setDataRef = useRef(res.setData)
  useEffect(() => {
    setDataRef.current = res.setData
  })
  const setData = useCallback((d) => setDataRef.current(d), [])
  const { follow, reset } = run
  const finish = useCallback(async () => {
    try {
      setData(await load())
    } catch (err) {
      setError(err.message)
    }
    setPending(null)
    reset()
    if (window.location.hash.includes('run=')) window.history.replaceState(null, '', `#/chat/c/${id}`)
  }, [load, id, reset, setData])

  // 주소로 넘어온 실행(새 대화의 첫 질문)을 따라간다.
  useEffect(() => {
    if (!runId) return
    let alive = true
    follow(runId).then((r) => {
      if (alive && r !== null) finish()
    })
    return () => {
      alive = false
    }
  }, [runId, follow, finish])

  const messages = res.data?.messages || []
  const convs = res.data?.convs
  const conv = convs?.find((c) => c.id === id)
  const turns = []
  for (const m of messages) {
    if (m.role === 'USER') turns.push({ q: m, a: null })
    else {
      const last = turns[turns.length - 1]
      if (last && !last.a) last.a = m
      else turns.push({ q: null, a: m })
    }
  }
  const lastTurn = turns[turns.length - 1]
  const live = !!pending
  const busy = run.status === 'running'

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: 'end' })
  }, [messages.length, run.text, live])

  const send = async (text) => {
    const t = (text || '').trim()
    if (!t || sending || live) return
    setSending(true)
    setError('')
    try {
      const ids = photos.ids
      const { run_id: newRun } = await startRun(pid, { text: t, conversation_id: id, ...(ids.length ? { asset_ids: ids } : {}) })
      setDraft('')
      setPending({ text: t, runId: newRun, photos: ids.map(fileUrl) })
      photos.clear()
      setSending(false)
      const r = await follow(newRun)
      if (r !== null) await finish()
    } catch (err) {
      setSending(false)
      setError(runError(err))
    }
  }
  const jump = (i) => {
    setCurrent(i)
    refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(plainText(text))
      setToast('복사했어요.')
    } catch {
      setToast('복사하지 못했어요.')
    }
  }

  const title = conv?.title || messages.find((m) => m.role === 'USER')?.content?.slice(0, 40) || '새 대화'
  const isPast = convs && convs[0]?.id !== id && messages.length > 0
  const lastAnswer = [...messages].reverse().find((m) => m.role === 'ASSISTANT')
  const outcome = lastTurn?.q && !lastTurn.a && !live ? lastTurn.q.run_outcome : null
  const previews = turns.filter((t) => t.q).map((t) => ({ q: t.q.content, a: plainText(t.a?.content || '') }))

  const overlay =
    dialog?.type === 'scope' ? (
      <ScopeDialog
        conversationId={id}
        onClose={() => setDialog(null)}
        onApplied={(kinds) => {
          scope.setData((s) => ({ ...(s || {}), scope: { ...(s?.scope || {}), kinds } }))
          setDialog(null)
          setToast('참고 범위를 적용했어요.')
        }}
      />
    ) : dialog?.type === 'task' ? (
      <TaskDialog
        proposals={lastAnswer?.proposals}
        onClose={() => setDialog(null)}
        onDone={(tasks) => {
          setDialog({ type: 'taskDone', tasks })
          load().then(setData, () => {})
        }}
      />
    ) : dialog?.type === 'taskDone' ? (
      <TaskDoneDialog tasks={dialog.tasks} onClose={() => setDialog(null)} />
    ) : dialog?.type === 'sources' ? (
      <SourcesDialog sources={dialog.msg.source_manifest || []} onClose={() => setDialog(null)} />
    ) : dialog?.type === 'more' ? (
      <MoreDialog conversationId={id} onClose={() => setDialog(null)} />
    ) : preview ? (
      <PastConversationDialog conv={preview} onClose={() => setPreview(null)} />
    ) : null

  return (
    <AppShell scope="project" active="chat" overlay={overlay}>
      <div className="chat">
        <ChatHeader title={res.loading && !res.data ? 'AI 어시' : title} withNew />
        <div className="chat-body">
          <PositionNavigator count={previews.length} current={current ?? previews.length - 1} onJump={jump} previews={previews} />
          <div className="chat-main">
            <div className="chat-viewport chat-viewport--stream scroll-y">
              <div className="col g32" style={{ padding: 32 }}>
                {res.loading && !res.data && <p className="t-16r">{LOADING}</p>}
                {res.error && (
                  <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                    <p className="t-16sb">대화를 불러오지 못했어요.</p>
                    <p className="t-14r">{res.error.message}</p>
                    <div className="row g12">
                      <Button size="sm" onClick={res.reload}>
                        다시 시도
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => go('/chat/new')}>
                        새 대화
                      </Button>
                    </div>
                  </div>
                )}
                {isPast && (
                  <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                    <p className="t-18sb">{`${convDate(conv)}의 대화`}</p>
                    <p className="t-14r">이전 질문과 답변을 그대로 불러왔어요. 과거 답변은 당시의 기록을 기준으로 남아 있으니, 현재 제품·자료가 바뀌었다면 원본을 확인한 뒤 이어서 요청하세요.</p>
                    <div>
                      <Button variant="secondary" size="xs" onClick={() => go('/docs/library')}>
                        현재 참고 정보 확인
                      </Button>
                    </div>
                  </div>
                )}
                {res.data && messages.length === 0 && !live && <p className="t-16r c-secondary">무엇을 도와드릴까요? 아래 입력창에 질문을 적어주세요.</p>}
                {turns.map((t, i) => {
                  const qi = turns.slice(0, i + 1).filter((x) => x.q).length - 1
                  return (
                    <div key={t.q?.id || t.a?.id} ref={t.q ? (el) => (refs.current[qi] = el) : undefined} className="col g16 wfull">
                      {t.q && <Question text={t.q.content} photos={(t.q.asset_ids || []).map(fileUrl)} />}
                      {t.a && <Answer m={t.a} onCopy={() => copy(t.a.content)} onSources={() => setDialog({ type: 'sources', msg: t.a })} />}
                      {t !== lastTurn && t.q && !t.a && t.q.run_outcome && <p className="t-14r c-secondary">이 질문에는 답변을 받지 못했어요.</p>}
                    </div>
                  )
                })}
                {live && (
                  <div className="col g16 wfull" aria-live="polite">
                    {pending.text && !messages.some((m) => m.request_id === pending.runId) && <Question text={pending.text} photos={pending.photos} />}
                    <div className="bubble-a">
                      {run.text ? (
                        <RichText text={run.text} />
                      ) : (
                        <p className="t-16r row g8">
                          <Icon name="loader" size={20} className="spin" />
                          답변을 만들고 있어요.
                        </p>
                      )}
                    </div>
                  </div>
                )}
                {outcome?.status === 'stopped' && (
                  <>
                    <div className="bubble-a" style={{ padding: '12px 12px' }}>
                      <p className="t-14r">답변을 표시하기 전에 생성을 중지했어요.</p>
                    </div>
                    <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                      <p className="t-16sb">답변 생성을 중지했어요.</p>
                      <p className="t-14r">입력한 요청은 남겨뒀어요. 같은 요청으로 다시 생성하거나 내용을 바꿔 보내세요.</p>
                      <div>
                        <Button variant="secondary" size="sm" disabled={sending} onClick={() => send(lastTurn.q.content)}>
                          다시 생성
                        </Button>
                      </div>
                    </div>
                  </>
                )}
                {(outcome?.status === 'failed' || outcome?.status === 'unknown') && (
                  <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                    <p className="t-16sb">답변을 불러오지 못했어요.</p>
                    <p className="t-14r">{failText(outcome.error_code)}</p>
                    <div className="row g12">
                      <Button size="sm" disabled={sending} onClick={() => send(lastTurn.q.content)}>
                        다시 시도
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => setDraft(lastTurn.q.content)}>
                        요청 수정하기
                      </Button>
                    </div>
                  </div>
                )}
                {lastTurn?.a && !live && (
                  <div className="row g8">
                    <Button size="sm" icon="list-checks" onClick={() => setDialog({ type: 'task' })}>
                      할 일로 정리
                    </Button>
                    <Button variant="text" size="xs" onClick={() => setDialog({ type: 'more' })}>
                      더보기
                    </Button>
                  </div>
                )}
                <div ref={bottom} />
              </div>
            </div>
            <Composer
              placeholder={isPast ? '지난 대화에 이어서 요청할 내용을 적어주세요.' : '이어서 질문하거나 다음 작업을 요청하세요.'}
              value={draft}
              onChange={setDraft}
              onSend={() => send(draft)}
              onScope={() => setDialog({ type: 'scope' })}
              scopeLabel={scopeLabelOf(scope.data?.scope?.kinds)}
              busy={busy}
              disabled={sending || live}
              onStop={run.stop}
              error={error}
              photos={photos}
              noFiles={scope.data?.scope?.kinds ? !scope.data.scope.kinds.includes('file') : false}
            />
          </div>
          <HistoryPanel convs={convs} current={id} onPreview={setPreview} />
        </div>
      </div>
      {toast && <Toast onDone={hideToast}>{toast}</Toast>}
    </AppShell>
  )
}

/* AI-12 전체 대화 */
export function AllConversations() {
  const project = useProject()
  const res = useLoad(() => listConversations(project.id), [project.id])
  const [q, setQ] = useState('')
  const [term, setTerm] = useState('')
  const all = (res.data || []).filter((c) => c.message_count > 0)
  const rows = all.filter((c) => !term || (c.title || '').includes(term) || (c.preview || '').includes(term))
  return (
    <AppShell scope="project" active="chat">
      <div className="work-scroll" style={{ padding: '32px 88px' }}>
        <div className="col g24" style={{ width: 1440 }}>
          <div className="row g16">
            <h1 className="t-30b grow">전체 대화</h1>
            <Button icon="message-square-plus" size="sm" onClick={() => go('/chat/new')}>
              새 대화
            </Button>
          </div>
          <p className="t-14r">{`${project.name} · 전체 ${all.length}개 · 최근 업데이트순`}</p>
          <form
            className="row g24"
            style={{ alignItems: 'flex-end' }}
            onSubmit={(e) => {
              e.preventDefault()
              setTerm(q.trim())
            }}
          >
            <FormField
              label="대화 검색"
              placeholder="제목이나 대화 내용으로 검색"
              value={q}
              onChange={(v) => {
                setQ(v)
                if (!v.trim()) setTerm('')
              }}
              style={{ width: 1000 }}
            />
            <div className="grow" />
            <Button type="submit" variant="secondary" size="sm" icon="search">
              검색
            </Button>
          </form>
          <div className="col">
            {res.loading && <p className="t-14r" style={{ padding: 16 }}>{LOADING}</p>}
            {res.error && (
              <p className="field__error" style={{ padding: 16 }}>
                {res.error.message}
              </p>
            )}
            {rows.map((c) => (
              <div key={c.id} className="conv-row">
                <div className="col g8 grow">
                  <p className="t-18sb">{convTitle(c)}</p>
                  <p className="t-14r">{plainText(c.preview)}</p>
                </div>
                <p className="t-14r" style={{ width: 96 }}>
                  {convDate(c)}
                </p>
                <Button variant="secondary" size="sm" onClick={() => go(`/chat/c/${c.id}`)}>
                  열기
                </Button>
              </div>
            ))}
            {res.data && all.length === 0 && <p className="t-14r" style={{ padding: 16 }}>아직 나눈 대화가 없어요. 새 대화에서 질문해보세요.</p>}
            {res.data && all.length > 0 && rows.length === 0 && <p className="t-14r" style={{ padding: 16 }}>일치하는 대화가 없어요.</p>}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
