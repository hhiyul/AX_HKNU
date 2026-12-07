// AI-16 SNS 글 작성 조건 · AI-17 SNS 글 편집 · AI-18 저장 완료 · AI-19 게시할 날짜 · AI-20 일정 추가 완료 · AI-22 게시 사진 선택
// 초안은 AI 실행(mode: chat)으로 만들고, 저장은 프로젝트 산출물(items/document)로 한다. 게시할 날짜는 실제 할 일로 등록한다.
import { useCallback, useEffect, useState } from 'react'
import { go } from '../lib/router.js'
import { useProject, useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { createSnsPost, getSnsPost, listConversations, listMessages, runError, saveSnsPost, startConversation, useRun } from '../api/chat.js'
import { listProducts, photoUrl } from '../api/products.js'
import { createTask, today } from '../api/tasks.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Icon, Modal, ModalHead, Toast } from '../components/ui.jsx'
import { plainText } from '../lib/aiText.jsx'

const LOADING = '불러오는 중이에요…'
const uniq = (a) => [...new Set(a.filter(Boolean))]

function productLine(p) {
  const opts = p.options || []
  return [p.material, uniq(opts.map((o) => o.color)).join('·'), uniq(opts.map((o) => o.size)).join('·')].filter(Boolean).join(' / ')
}

// 답변 → { caption, tags }. "캡션:" "해시태그:" 형식을 우선 읽고, 아니면 해시태그만 있는 줄을 태그로 뺀다.
function parsePost(raw) {
  const body = []
  const tags = []
  let inTags = false
  for (const line of plainText(raw).split('\n')) {
    const s = line.trim()
    const cap = s.match(/^(?:게시\s*)?캡션\s*[:：]\s*(.*)$/)
    if (cap) {
      inTags = false
      if (cap[1]) body.push(cap[1])
      continue
    }
    const ht = s.match(/^해시태그\s*[:：]\s*(.*)$/)
    if (ht) {
      inTags = true
      tags.push(...(ht[1].match(/#[^\s#]+/g) || []))
      continue
    }
    if (inTags || /^(#[^\s#]+\s*)+$/.test(s)) {
      tags.push(...(s.match(/#[^\s#]+/g) || []))
      continue
    }
    body.push(line)
  }
  return { caption: body.join('\n').trim(), tags: uniq(tags).join(' ') }
}

function SnsLayout({ title, sub, children, footer, side, backTo = '/chat' }) {
  return (
    <div className="sns">
      <header className="row g16" style={{ padding: '32px 0 0' }}>
        <h1 className="t-30b grow">{title}</h1>
        <Button variant="secondary" onClick={() => go(backTo)}>
          대화로 돌아가기
        </Button>
      </header>
      {sub && <p className="t-14r" style={{ marginTop: 12 }}>{sub}</p>}
      <div className="sns__body scroll-y">
        <div className="row-top g24">
          <div className="col g24" style={{ width: 1080, flexShrink: 0 }}>
            {children}
          </div>
          {side}
        </div>
      </div>
      <footer className="row g16" style={{ height: 88, flexShrink: 0 }}>
        {footer}
      </footer>
    </div>
  )
}

const LENGTH_RULE = { 짧게: '2~3문장', 보통: '4~6문장', 길게: '8~10문장' }

function snsPrompt({ product, purpose, tone, length, extra }) {
  const target = product?.name ? `제품 "${product.name}"` : '이 프로젝트의 제품'
  return [
    `${target}을(를) 소개하는 SNS 이미지 게시물의 캡션을 써줘.`,
    `- 글의 목적: ${purpose}`,
    `- 말투: ${tone === '브랜드 말투 사용' ? '브랜드에 기록한 말투와 표현을 따르고, 피할 표현은 쓰지 마' : tone}`,
    `- 길이: ${length}(${LENGTH_RULE[length] || '4~6문장'})`,
    extra.trim() ? `- 추가 요청: ${extra.trim()}` : '',
    '제품 정보(소재·옵션·제작 의도)와 브랜드 정보를 참고하고, 기록에 없는 가격·수치·혜택은 지어내지 마.',
    '마크다운 기호 없이 아래 형식으로만 답해줘.',
    '캡션:',
    '(게시 캡션)',
    '해시태그:',
    '#태그 #태그 (5개 이내)',
  ]
    .filter(Boolean)
    .join('\n')
}

/* AI-16 */
export function SnsSetup({ query = {} }) {
  const project = useProject()
  const products = useLoad(() => listProducts(project.id), [project.id])
  const convs = useLoad(() => (query.conv ? listConversations(project.id) : Promise.resolve([])), [project.id, query.conv])
  const [purpose, setPurpose] = useState(['제품 소개'])
  const [tone, setTone] = useState(['브랜드 말투 사용'])
  const [length, setLength] = useState(['보통'])
  const [extra, setExtra] = useState('제품의 색과 소재를 소개하고, 일상의 착용 장면을 담아주세요.')
  const [picked, setPicked] = useState(query.product || null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const list = products.data || []
  const product = list.find((p) => p.id === picked) || list.find((p) => p.status === 'registered') || list[0]
  const source = (convs.data || []).find((c) => c.id === query.conv)

  const create = async () => {
    setBusy(true)
    setError('')
    const cond = { purpose: purpose[0] || '제품 소개', tone: tone[0] || '브랜드 말투 사용', length: length[0] || '보통' }
    try {
      const { conversation, runId } = await startConversation(project.id, snsPrompt({ product, extra, ...cond }), {
        title: `SNS 글 · ${product?.name || project.name}`.slice(0, 100),
        mode: 'chat',
      })
      const qs = new URLSearchParams({ run: runId, conv: conversation.id, ...cond, ...(product ? { product: product.id } : {}), ...(query.conv ? { from: query.conv } : {}) })
      go(`/chat/sns/edit?${qs}`)
    } catch (err) {
      setBusy(false)
      setError(runError(err))
    }
  }

  return (
    <AppShell scope="project" active="chat">
      <SnsLayout
        title="SNS 게시물 준비"
        sub="이미지 게시물에 전할 내용과 브랜드 말투를 정해요. 게시할 채널은 활용할 때 선택할 수 있어요."
        backTo={query.conv ? `/chat/c/${query.conv}` : '/chat'}
        footer={
          <>
            {error ? (
              <p className="field__error grow" role="alert">
                {error}
              </p>
            ) : (
              <p className="t-14r grow">선택한 제품과 작성 조건으로 초안을 만들어요. 날짜는 저장한 뒤 정할 수 있어요.</p>
            )}
            <Button disabled={busy || products.loading} onClick={create}>
              {busy ? '초안 요청 중…' : '초안 만들기'}
            </Button>
          </>
        }
      >
        <div className="col g24">
          <p className="t-16sb">글의 목적</p>
          <ChipGroup options={['제품 소개', '펀딩 안내', '제작 과정']} value={purpose} onChange={setPurpose} multiple={false} />
        </div>
        <div className="col g24">
          <p className="t-16sb">말투</p>
          <ChipGroup options={['브랜드 말투 사용', '담백하게', '친근하게']} value={tone} onChange={setTone} multiple={false} />
          <p className="t-14r">브랜드에 기록한 표현과 피할 표현을 참고해요.</p>
        </div>
        <div className="col g24">
          <p className="t-16sb">길이</p>
          <ChipGroup options={['짧게', '보통', '길게']} value={length} onChange={setLength} multiple={false} />
        </div>
        <FormField multiline label="추가 요청" value={extra} onChange={setExtra} />
        <div className="card">
          <p className="t-16sb">{product ? '참고 제품 1개' : '참고 제품'}</p>
          {products.loading && <p className="t-14r">{LOADING}</p>}
          {products.error && <p className="field__error">{products.error.message}</p>}
          {products.data && list.length === 0 && (
            <>
              <p className="t-14r">아직 등록한 제품이 없어요. 제품을 등록하면 사진과 정보를 함께 참고해요. 지금은 프로젝트·브랜드 정보로 초안을 만들어요.</p>
              <div>
                <Button variant="secondary" onClick={() => go('/products')}>
                  제품 등록하러 가기
                </Button>
              </div>
            </>
          )}
          {list.length > 1 && (
            <ChipGroup
              options={list.map((p) => p.name || '이름 없는 제품')}
              value={product ? [product.name || '이름 없는 제품'] : []}
              onChange={(v) => setPicked(list.find((p) => (p.name || '이름 없는 제품') === v[0])?.id || null)}
              multiple={false}
              gap={8}
            />
          )}
          {product && (
            <>
              {product.photo_ids?.[0] && (
                <div className="col g8">
                  <img src={photoUrl(product.photo_ids[0])} alt={product.name} style={{ width: 240, height: 112, objectFit: 'cover', borderRadius: 12 }} />
                  <p className="t-14r">제품에 등록된 사진</p>
                </div>
              )}
              <p className="t-16r">{productLine(product) || product.name}</p>
              <div>
                <Button variant="secondary" onClick={() => go(`/products/${product.id}`)}>
                  제품 정보 보기
                </Button>
              </div>
            </>
          )}
        </div>
        {source && (
          <div className="card">
            <p className="t-16sb">원본 대화 연결</p>
            <p className="t-14r">
              {source.title || '새 대화'}
              <br />
              글을 저장해도 원본 제품과 대화로 돌아갈 수 있어요.
            </p>
          </div>
        )}
      </SnsLayout>
    </AppShell>
  )
}

function PhotoSelectDialog({ photos, selected, productId, onApply, onClose }) {
  const [sel, setSel] = useState(selected)
  const toggle = (c) => setSel((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]))
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="게시할 사진 선택" onClose={onClose}>
        제품에 등록된 이미지
      </ModalHead>
      {photos.length === 0 && <p className="t-16r">제품에 등록된 사진이 없어요. 제품 정보에서 사진을 추가해주세요.</p>}
      <div className="row wrap g16" style={{ rowGap: 24 }}>
        {photos.map((ph) => (
          <div key={ph.id} className="col g16">
            <div className="col g8">
              <img src={photoUrl(ph.id)} alt={ph.label} style={{ width: 200, height: 112, objectFit: 'cover', borderRadius: 12 }} />
              <p className="t-14r">{ph.label}</p>
            </div>
            <div>
              <button type="button" className="chip" aria-pressed={sel.includes(ph.id)} onClick={() => toggle(ph.id)}>
                {sel.includes(ph.id) ? '게시 이미지로 사용' : '선택'}
              </button>
            </div>
          </div>
        ))}
      </div>
      <p className="t-13r">선택과 순서는 이 화면의 미리보기에만 반영해요. 제품의 원본 사진은 유지해요.</p>
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => go(productId ? `/products/${productId}/edit` : '/products')}>
          사진 추가
        </Button>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button onClick={() => onApply(sel)}>선택한 이미지 적용</Button>
      </div>
    </Modal>
  )
}

function SavedDialog({ title, onClose, onSchedule, backTo }) {
  return (
    <Modal width={480} radius={8} onClose={onClose}>
      <ModalHead title="게시 준비를 마쳤어요" onClose={onClose}>
        {`${title} · SNS 글`}
      </ModalHead>
      <p className="t-16r">공개 캡션과 해시태그를 문서로 저장했어요. 복사해서 게시하거나 게시할 날짜를 정해보세요.</p>
      <p className="t-13r">게시 준비 완료 · SNS에 직접 게시한 뒤 실행 상태를 기록해요.</p>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => go(backTo)}>
          대화로 돌아가기
        </Button>
        <Button variant="secondary" onClick={() => go('/docs')}>
          저장된 글 보기
        </Button>
        <Button onClick={onSchedule}>게시할 날짜 정하기</Button>
      </div>
    </Modal>
  )
}

function PostDateDialog({ title, onClose, onDone }) {
  const project = useProject()
  const [task, setTask] = useState('SNS 소개글 직접 게시')
  const [date, setDate] = useState(today())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    setBusy(true)
    setError('')
    try {
      onDone(await createTask(project.id, { title: task.trim(), date, note: `SNS 글 · ${title}` }))
    } catch (err) {
      setBusy(false)
      setError(err.message)
    }
  }
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="게시할 날짜 정하기" onClose={onClose}>
        {`연결 문서 · ${title}`}
      </ModalHead>
      <FormField label="할 일 내용" value={task} onChange={setTask} />
      <FormField label="게시할 날짜" type="date" value={date} onChange={setDate} />
      <p className="t-16r">작업 일정에 날짜를 추가해요. SNS에 자동 게시되지 않으며, 날짜는 나중에 바꿀 수 있어요.</p>
      {error && <p className="field__error">{error}</p>}
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button icon="calendar-plus" disabled={!task.trim() || !date || busy} onClick={save}>
          {busy ? '추가하는 중…' : '일정에 추가'}
        </Button>
      </div>
    </Modal>
  )
}

function PostDoneDialog({ task, onClose, backTo }) {
  return (
    <Modal width={480} radius={8} onClose={onClose}>
      <ModalHead title="작업 일정에 추가했어요" onClose={onClose} />
      <div className="card card--r8">
        <p className="t-18sb">{task.title}</p>
        <p className="t-16r">{`${String(task.date || '').replaceAll('-', '.')} · 미완료`}</p>
      </div>
      <p className="t-13r">게시 자료는 준비됐어요. SNS에 직접 게시한 뒤 할 일을 완료로 표시해주세요.</p>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => go(backTo)}>
          대화로 돌아가기
        </Button>
        <Button onClick={() => go('/schedule')}>일정에서 확인</Button>
      </div>
    </Modal>
  )
}

/* AI-17 ~ AI-22
   ?run=&conv=  방금 요청한 초안을 받아 편집 · ?key=  저장한 SNS 글을 다시 편집 */
export function SnsEdit({ query = {} }) {
  const project = useProject()
  const { projectBrand } = useSession()
  const pid = project.id
  const products = useLoad(() => listProducts(pid), [pid])
  const run = useRun(pid)
  const [doc, setDoc] = useState(null) // 저장된 글 { key, revision }
  const [loadState, setLoadState] = useState(query.key ? 'loading' : query.run ? 'generating' : 'ready') // loading · generating · ready · failed
  const [loadError, setLoadError] = useState('')
  const [title, setTitle] = useState('')
  const [caption, setCaption] = useState('')
  const [tags, setTags] = useState('')
  const [cutsSel, setCuts] = useState(null)
  const [dialog, setDialog] = useState(null)
  const [task, setTask] = useState(null)
  const [toast, setToast] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const hideToast = useCallback(() => setToast(''), [])
  const { follow } = run

  const list = products.data || []
  const product = list.find((p) => p.id === query.product)
  const photos = list.flatMap((p) => (p.photo_ids || []).map((id, i) => ({ id, label: `${p.name || '제품'} · 사진 ${i + 1}`, productId: p.id })))
  const cuts = cutsSel ?? (product?.photo_ids || []).slice(0, 2)
  const shownTitle = title || (product?.name ? `${product.name} 소개` : 'SNS 글')
  const backTo = query.from ? `/chat/c/${query.from}` : query.conv ? `/chat/c/${query.conv}` : '/chat'

  // 저장한 글 열기
  useEffect(() => {
    if (!query.key) return
    let alive = true
    getSnsPost(pid, query.key).then(
      (item) => {
        if (!alive) return
        const parsed = parsePost(item.content || '')
        setDoc({ key: item.key, revision: item.revision })
        setTitle(item.title || '')
        setCaption(parsed.caption)
        setTags(parsed.tags)
        setLoadState('ready')
      },
      (err) => {
        if (!alive) return
        setLoadError(err.message)
        setLoadState('failed')
      },
    )
    return () => {
      alive = false
    }
  }, [pid, query.key])

  // 방금 요청한 초안 받기
  useEffect(() => {
    if (query.key || !query.run) return
    let alive = true
    follow(query.run).then(async (r) => {
      if (!alive || r === null) return
      try {
        const msgs = query.conv ? await listMessages(pid, query.conv) : []
        const answer =
          msgs.find((m) => m.id === r.assistant_message_id) || [...msgs].reverse().find((m) => m.role === 'ASSISTANT' && m.request_id === query.run)
        if (!alive) return
        if (!answer?.content || (r.status !== 'completed' && r.status !== 'stopped')) {
          setLoadError(r.status === 'stopped' ? '초안 생성을 중지했어요.' : '초안을 만들지 못했어요. 조건을 확인하고 다시 만들어주세요.')
          setLoadState('failed')
          return
        }
        const parsed = parsePost(answer.content)
        setCaption(parsed.caption)
        setTags(parsed.tags)
        setLoadState('ready')
      } catch (err) {
        if (!alive) return
        setLoadError(err.message)
        setLoadState('failed')
      }
    })
    return () => {
      alive = false
    }
  }, [pid, query.key, query.run, query.conv, follow])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tags.trim() ? `${caption}\n\n${tags}` : caption)
      setToast('복사했어요.')
    } catch {
      setToast('복사하지 못했어요.')
    }
  }
  const save = async () => {
    setSaving(true)
    setSaveError('')
    const content = tags.trim() ? `${caption.trim()}\n\n${tags.trim()}` : caption.trim()
    try {
      const item = doc ? await saveSnsPost(pid, doc.key, shownTitle, content, doc.revision) : await createSnsPost(pid, shownTitle, content)
      setDoc({ key: item.key, revision: item.revision })
      // 다시 저장하면 같은 글을 고치도록 주소에 key를 남긴다(화면은 그대로).
      window.history.replaceState(null, '', `#/chat/sns/edit?${new URLSearchParams({ key: item.key, ...(query.product ? { product: query.product } : {}) })}`)
      setSaving(false)
      setDialog('saved')
    } catch (err) {
      setSaving(false)
      setSaveError(err.status === 409 ? '다른 곳에서 이 글을 고쳤어요. 새로고침한 뒤 다시 저장해주세요.' : err.message)
    }
  }

  const condition = query.key
    ? '저장한 SNS 글'
    : query.purpose
      ? `${query.purpose} · ${query.tone === '브랜드 말투 사용' ? '브랜드 말투' : query.tone || '브랜드 말투'}`
      : '직접 작성'
  const overlay =
    dialog === 'photos' ? (
      <PhotoSelectDialog
        photos={photos}
        selected={cuts}
        productId={product?.id}
        onClose={() => setDialog(null)}
        onApply={(sel) => {
          setCuts(sel)
          setDialog(null)
        }}
      />
    ) : dialog === 'saved' ? (
      <SavedDialog title={shownTitle} backTo={backTo} onClose={() => setDialog(null)} onSchedule={() => setDialog('date')} />
    ) : dialog === 'date' ? (
      <PostDateDialog
        title={shownTitle}
        onClose={() => setDialog(null)}
        onDone={(t) => {
          setTask(t)
          setDialog('done')
        }}
      />
    ) : dialog === 'done' ? (
      <PostDoneDialog task={task} backTo={backTo} onClose={() => setDialog(null)} />
    ) : null
  const ready = loadState === 'ready'
  return (
    <AppShell scope="project" active="chat" overlay={overlay}>
      <SnsLayout
        title={shownTitle}
        backTo={backTo}
        footer={
          <>
            {saveError ? (
              <p className="field__error grow" role="alert">
                {saveError}
              </p>
            ) : (
              <p className="t-14r grow">사진·문구·가격·날짜를 확인한 뒤 저장해주세요.</p>
            )}
            <Button variant="secondary" icon="copy" disabled={!caption.trim()} onClick={copy}>
              본문·해시태그 복사
            </Button>
            <Button disabled={!ready || !caption.trim() || saving} onClick={save}>
              {saving ? '저장하는 중…' : '확인하고 저장'}
            </Button>
          </>
        }
        side={
          <aside className="sns-preview">
            <div className="col g4" style={{ padding: 16 }}>
              <p className="t-16sb">게시물 미리보기</p>
              <p className="t-14r c-secondary">이미지 게시물 · 게시 전 확인</p>
            </div>
            {cuts[0] && <img src={photoUrl(cuts[0])} alt="" style={{ width: '100%', height: 312, objectFit: 'cover' }} />}
            <div className="col g12" style={{ padding: 16 }}>
              <p className="t-16sb">{projectBrand?.name || project.name}</p>
              <p className="t-16r pre">{caption || '캡션을 입력하면 여기에 보여요.'}</p>
              <p className="t-14r c-secondary">{tags}</p>
              <p className="t-13r c-secondary">실제 채널에서는 이미지와 글이 다르게 표시될 수 있어요.</p>
              <div className="col g8" style={{ padding: 12, background: 'var(--ax-bg-subtle)', borderRadius: 8 }}>
                <p className="t-14r c-secondary">작성 조건</p>
                <p className="t-16r">
                  {condition}
                  {query.length && (
                    <>
                      <br />
                      {`${query.length} 길이`}
                    </>
                  )}
                </p>
                <p className="t-14r c-secondary">저장한 뒤 게시할 날짜를 정할 수 있어요.</p>
              </div>
              <p className="t-14r c-secondary">{doc ? '저장됨 → 게시할 날짜 정하기' : '작성 중 → 확인하고 저장 → 게시 준비'}</p>
            </div>
          </aside>
        }
      >
        {loadState === 'loading' && <p className="t-16r">{LOADING}</p>}
        {loadState === 'generating' && (
          <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
            <p className="t-16sb row g8">
              <Icon name="loader" size={20} className="spin" />
              초안을 만들고 있어요.
            </p>
            {run.text && <p className="t-14r pre">{plainText(run.text)}</p>}
            <div>
              <Button variant="secondary" size="sm" onClick={run.stop}>
                생성 중지
              </Button>
            </div>
          </div>
        )}
        {loadState === 'failed' && (
          <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
            <p className="t-16sb">{query.key ? '저장한 글을 불러오지 못했어요.' : '초안을 받지 못했어요.'}</p>
            <p className="t-14r">{loadError}</p>
            <div className="row g12">
              <Button size="sm" onClick={() => go(`/chat/sns${query.product ? `?product=${query.product}` : ''}`)}>
                조건으로 돌아가기
              </Button>
              {!query.key && (
                <Button variant="secondary" size="sm" onClick={() => setLoadState('ready')}>
                  직접 작성하기
                </Button>
              )}
            </div>
          </div>
        )}
        <div className="row between">
          <p className="t-14r">게시 이미지</p>
          <Button variant="secondary" onClick={() => setDialog('photos')}>
            사진 추가·선택
          </Button>
        </div>
        <div className="row-top g16">
          {cuts.map((id) => {
            const ph = photos.find((x) => x.id === id)
            return (
              <div key={id} className="col g8 grow">
                <img src={photoUrl(id)} alt={ph?.label || '게시 이미지'} style={{ width: '100%', height: 248, objectFit: 'cover', borderRadius: 12 }} />
                <p className="t-14r">{ph?.label || '게시 이미지'}</p>
              </div>
            )
          })}
          {products.loading && <p className="t-14r c-secondary">{LOADING}</p>}
          {products.data && cuts.length === 0 && (
            <p className="t-14r c-secondary">{photos.length ? '게시할 사진을 선택해주세요.' : '제품에 등록된 사진이 없어요. 제품 정보에서 사진을 추가할 수 있어요.'}</p>
          )}
        </div>
        {cuts.length > 0 && (
          <div>
            <Button variant="secondary" onClick={() => setCuts(cuts.slice(0, -1))}>
              제외
            </Button>
          </div>
        )}
        <p className="t-14r">사진은 제품에 등록된 원본을 써요. 저장하는 글에는 캡션과 해시태그만 들어가요.</p>
        <FormField multiline label="게시 캡션 · 공개" value={caption} onChange={setCaption} />
        <FormField label="해시태그" value={tags} onChange={setTags} />
      </SnsLayout>
      {toast && <Toast onDone={hideToast}>{toast}</Toast>}
    </AppShell>
  )
}
