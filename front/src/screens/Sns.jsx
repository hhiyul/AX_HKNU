// 11 SNS 글 · 이미지 · 게시할 일 — 백엔드 /projects/{id}/sns-posts
// HF-AI-16 작성 조건 · AI-17 글 편집 · 이미지 순서 변경 · 이미지 누락 · AI-18 저장 완료
// HF-AI-19 게시할 일 연결 · AI-20 연결 완료 · AI-22 게시 이미지 선택
// 자동으로 게시하지 않는다. 글 저장(status saved)과 SNS 게시 완료(연결한 할 일의 완료)는 따로 관리한다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, FormLayout, LoadState, Page, Photo, Section, Toast } from '../components/ui.jsx'
import { listProducts, photoUrl } from '../api/products.js'
import { LENGTHS, PURPOSES, TONES, createPost, getPost, linkPostTask, regeneratePost, savePost } from '../api/sns.js'
import { today } from '../api/tasks.js'
import { listConversations } from '../api/chat.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const dotted = (iso) => (iso || '').replaceAll('-', '.')

function Pick({ title, options, value, onChange, help }) {
  return (
    <Section title={title}>
      <div className="choice-row">
        {options.map((o) => <Choice key={o} selected={value === o} onClick={() => onChange(o)}>{o}</Choice>)}
      </div>
      {help && <p className="t-ui">{help}</p>}
    </Section>
  )
}

// 제품 요약: 소재 / 색 / 크기 (예: 칠보 장식 · 은 체인 / 레드 · 블루 / S · M)
const uniq = (xs) => [...new Set(xs.filter(Boolean))]
const productSummary = (p) => [
  p.material,
  uniq((p.options || []).map((o) => o.color)).join(' · '),
  uniq((p.options || []).map((o) => o.size)).join(' · '),
].filter(Boolean).join(' / ') || (p.options || []).map((o) => o.name).join(' · ')

const two = (i) => String(i + 1).padStart(2, '0')
const Req = () => <span className="req-badge">필수</span>

// HF-AI-16 SNS 글 작성 조건
export function SnsSetup({ conversation }) {
  const { project } = useWorkspace()
  const res = useLoad(() => listProducts(project.id), [project.id])
  const convRes = useLoad(() => (conversation ? listConversations(project.id) : Promise.resolve([])), [project.id, conversation])
  const ready = (res.data || []).filter((p) => p.status === 'registered')
  const [picked, setPicked] = useState(null)
  const chosen = picked ?? ready.slice(0, 1).map((p) => p.id)
  const [purpose, setPurpose] = useState(PURPOSES[0])
  const [tone, setTone] = useState(TONES[0])
  const [length, setLength] = useState('보통')
  const [request, setRequest] = useState('')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const back = conversation ? paths.conversation(conversation) : paths.chat
  const conv = (convRes.data || []).find((c) => c.id === conversation)
  const toggle = (id) => setPicked(chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id])

  const create = async () => {
    setBusy(true)
    try {
      const post = await createPost(project.id, {
        product_ids: chosen, purpose, tone, length, request: request.trim(), conversation_id: conversation || null,
      })
      go(`${paths.snsEdit(post.id)}${post.draft_error ? '?dialog=draft-error' : ''}`)
    } catch (err) { setBusy(false); setToast(err.message) }
  }

  return (
    <Shell section="docs">
      <Page title="SNS 글 작성 조건" subtitle="AI 채팅에서 선택한 제품을 참고해 글의 목적·말투·길이를 정하세요."
        actions={<Button href={back}>대화로 돌아가기</Button>}
        footer={{
          note: busy ? 'AI가 초안을 만들고 있어요…' : '참고 제품·목적·말투·길이를 확인한 뒤 초안을 만들어요.',
          children: <Button tone="ink" disabled={busy} aria-busy={busy} onClick={create}>{busy ? '초안 만드는 중…' : '초안 만들기'}</Button>,
        }}>
        <FormLayout aside={
          <>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>참고 제품 {chosen.length}개</p>
              <LoadState res={res}>
                {ready.length ? ready.map((p) => (
                  <div key={p.id} className="stack-16">
                    {ready.length > 1 && <p className="t-control">{p.name}</p>}
                    <Photo src={p.photo_ids?.[0] ? photoUrl(p.photo_ids[0]) : null} label="사진 없음" meta="제품에 등록된 사진" width={240} />
                    <p className="t-control">{productSummary(p)}</p>
                    <div className="btn-row">
                      <Button href={paths.product(p.id)}>제품 정보 보기</Button>
                      {ready.length > 1 && <Choice selected={chosen.includes(p.id)} onClick={() => toggle(p.id)}>참고 제품</Choice>}
                    </div>
                  </div>
                )) : (
                  <>
                    <p className="t-control">등록 완료한 제품이 없어요. 제품 없이 브랜드 정보로 쓸 수 있어요.</p>
                    <div className="btn-row"><Button href={paths.productNew}>제품 등록</Button></div>
                  </>
                )}
              </LoadState>
            </div>
            {conversation && (
              <div className="card">
                <p className="t-row-title" style={{ fontSize: 16 }}>원본 대화 연결</p>
                <p className="t-control">{conv?.title || '원본 대화'}<br />글을 저장해도 원본 제품과 대화로 돌아갈 수 있어요.</p>
              </div>
            )}
          </>
        }>
          <Pick title="글의 목적" options={PURPOSES} value={purpose} onChange={setPurpose} />
          <Pick title="말투" options={TONES} value={tone} onChange={setTone} help="브랜드에 기록한 표현과 피할 표현을 참고해요." />
          <Pick title="길이" options={LENGTHS} value={length} onChange={setLength} />
          <Field id="sns-extra" multiline label="추가 요청 · 선택" placeholder="제품의 색과 소재를 소개하고, 일상의 착용 장면을 담아주세요."
            value={request} maxLength={2000} onChange={(e) => setRequest(e.target.value)} />
        </FormLayout>
      </Page>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-AI-17 SNS 글 편집 (+ 이미지 순서 변경 · 이미지 누락 · AI-22 · AI-18~20)
function Editor({ initial, candidates, dialog }) {
  const { project } = useWorkspace()
  const [post, setPost] = useState(initial)
  const [body, setBody] = useState(initial.body)
  const [tags, setTags] = useState(initial.hashtags)
  const [images, setImages] = useState(initial.images)
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(dialog === 'draft-error' ? null : dialog || null)
  const [task, setTask] = useState({ title: 'SNS 소개글 직접 게시', date: today() })
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState(dialog === 'draft-error' ? 'AI 초안을 만들지 못했어요. 본문을 직접 쓰거나 다시 만들어 주세요.' : '')
  const dirty = body !== post.body || tags !== post.hashtags || JSON.stringify(images) !== JSON.stringify(post.images)
  const ready = images.length > 0 && body.trim()
  const back = post.conversation_id ? paths.conversation(post.conversation_id) : paths.chat

  const move = (dir) => {
    const to = selected + dir
    if (to < 0 || to >= images.length) return
    const next = [...images]
    ;[next[selected], next[to]] = [next[to], next[selected]]
    setImages(next)
    setSelected(to)
  }
  const fail = (err) => setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 시도해주세요.' : err.message)
  const save = async (status) => {
    setBusy(true)
    try {
      const saved = await savePost(project.id, post.id, { body, hashtags: tags, images, revision: post.revision, ...(status ? { status } : {}) })
      setPost({ ...post, ...saved })
      if (status === 'saved') setOpen('saved')
      else setToast('임시 저장했어요.')
    } catch (err) { fail(err) } finally { setBusy(false) }
  }
  const regenerate = async () => {
    setBusy(true)
    try {
      const fresh = await regeneratePost(project.id, post.id, post.revision)
      setPost({ ...post, ...fresh }); setBody(fresh.body); setTags(fresh.hashtags)
      setToast('새 초안을 만들었어요.')
    } catch (err) { fail(err) } finally { setBusy(false) }
  }
  const link = async () => {
    setBusy(true)
    try {
      const result = await linkPostTask(project.id, post.id, task)
      setPost({ ...post, ...result.post })
      setOpen('posted')
    } catch (err) { fail(err) } finally { setBusy(false) }
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText([body.trim(), tags.trim()].filter(Boolean).join('\n\n')); setToast('복사했어요.') } catch { setToast('복사하지 못했어요. 본문을 직접 선택해 복사해주세요.') }
  }

  return (
    <Shell section="chat">
      <Page title="SNS 글 편집" subtitle="직접 수정한 본문과 게시 이미지를 문서에 저장하세요."
        actions={<><Button href={paths.docs}>저장된 글</Button><Button href={back}>대화로 돌아가기</Button></>}
        footer={{
          note: ready ? (post.status === 'saved' && !dirty ? '저장한 글이에요. 게시할 일을 연결할 수 있어요.' : '본문과 게시 이미지가 준비되면 문서에 저장할 수 있어요.')
            : '본문과 게시 이미지 1개 이상이 있어야 저장할 수 있어요.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button disabled={busy || !dirty} onClick={() => save()}>임시 저장</Button>
              {post.status === 'saved' && !dirty
                ? <Button tone="ink" disabled={busy} onClick={() => setOpen(post.task ? 'posted' : 'posting')}>{post.task ? '게시할 일 보기' : '게시할 일 연결'}</Button>
                : <Button tone="blue" disabled={!ready || busy} onClick={() => save('saved')}>문서에 저장</Button>}
            </div>
          ),
        }}>
        <FormLayout aside={
          <>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>작성 조건</p>
              <p className="t-control">{post.purpose} / {post.tone} / {post.length}</p>
              {post.request && <p className="t-ui">{post.request}</p>}
              <div className="btn-row"><Button disabled={busy} onClick={regenerate}>같은 조건으로 다시 만들기</Button></div>
            </div>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>SNS에 직접 게시해요.</p>
              <p className="t-control">본문·이미지를 준비하고 복사·내려받아 사용하세요.<br />플랫폼에서는 게시할 일과 완료 여부를 관리해요.</p>
              <div className="btn-row">
                <Button onClick={copy}>본문·해시태그 복사</Button>
                {images.map((img, i) => <a key={img.asset_id} className="btn" href={photoUrl(img.asset_id)} download>{`이미지 ${i + 1} 내려받기`}</a>)}
              </div>
              {post.task && <p className="t-ui">게시할 일 · {post.task.title} · {dotted(post.task.date)} · {post.task.done ? '게시 완료' : '미완료'}</p>}
            </div>
          </>
        }>
          <Field id="sns-body" multiline label="본문 · 필수" value={body} maxLength={5000} onChange={(e) => setBody(e.target.value)} />
          <Field id="sns-tags" label="해시태그 · 선택" value={tags} maxLength={500} onChange={(e) => setTags(e.target.value)} />
          <Section title="게시 이미지 · 필수">
            {images.length ? (
              <>
                <div className="row row--top">
                  {images.map((img, i) => (
                    <button key={img.asset_id} type="button" className="photo-pick" aria-pressed={selected === i} onClick={() => setSelected(i)}>
                      <span className="photo__image"><img src={photoUrl(img.asset_id)} alt={`게시 이미지 ${i + 1}`} /></span>
                      <span className="t-ui">{`이미지 0${i + 1}`}</span>
                    </button>
                  ))}
                </div>
                <div className="btn-row">
                  <Button onClick={() => setOpen('images')}>이미지 선택</Button>
                  <Button onClick={() => move(-1)} disabled={selected === 0}>앞으로</Button>
                  <Button onClick={() => move(1)} disabled={selected === images.length - 1}>뒤로</Button>
                  <Button onClick={() => { setImages(images.filter((_, i) => i !== selected)); setSelected(0) }}>제외</Button>
                </div>
                <div className="field-row">
                  {images.map((img, i) => (
                    <Field key={img.asset_id} id={`memo-${img.asset_id}`} label={`이미지 0${i + 1} 내부 메모 · 선택`} value={img.memo} maxLength={200}
                      onChange={(e) => setImages(images.map((x) => (x.asset_id === img.asset_id ? { ...x, memo: e.target.value } : x)))} />
                  ))}
                </div>
                <p className="t-ui">이미지 내부 메모는 공개 본문·복사·이미지 내려받기에 포함하지 않아요.</p>
              </>
            ) : (
              <div className="notice notice--roomy">
                <p className="t-control">게시할 이미지를 1개 이상 선택해 주세요.</p>
                <div className="btn-row"><Button tone="ink" onClick={() => setOpen('images')}>이미지 선택</Button></div>
              </div>
            )}
          </Section>
        </FormLayout>
      </Page>

      {open === 'images' && (
        <ImageSelectDialog candidates={candidates} value={images} onClose={() => setOpen(null)}
          onApply={(next) => { setImages(next); setSelected(0); setOpen(null) }} />
      )}
      {open === 'saved' && (
        <Dialog title="SNS 글을 문서에 저장했어요." size="sns" onClose={() => setOpen(null)}
          actions={<><Button size={44} href={back}>대화로 돌아가기</Button><Button size={44} href={paths.docs}>저장된 글 보기</Button>
            <Button size={44} tone="ink" onClick={() => setOpen(post.task ? 'posted' : 'posting')}>게시할 일 연결</Button></>}>
          <p className="t-row-title" style={{ fontSize: 16 }}>{post.title} · SNS 글</p>
          <p className="t-control">본문과 게시 이미지가 준비됐어요. 게시할 일을 연결하고, 저장한 글에서 복사·이미지 내려받기를 이어갈 수 있어요.</p>
          <p className="t-ui">글 작성 완료와 SNS 게시 완료는 별도로 관리해요. 자동으로 게시하지 않아요.</p>
        </Dialog>
      )}
      {open === 'posting' && (
        <Dialog title="게시할 내용을 확인하고 날짜를 정하세요." size="post" onClose={() => setOpen(null)}
          actions={<><Button onClick={() => setOpen(null)}>취소</Button><Button size={44} tone="ink" disabled={!task.title.trim() || !task.date || busy} onClick={link}>게시할 일 연결</Button></>}>
          <p className="t-control">연결 문서 · {post.title}</p>
          <Field id="post-task" label="할 일 내용" value={task.title} maxLength={200} onChange={(e) => setTask({ ...task, title: e.target.value })} />
          <Field id="post-date" type="date" label="게시할 날짜" value={task.date} onChange={(e) => setTask({ ...task, date: e.target.value })} />
          <p className="t-ui">SNS에는 직접 게시한 뒤 할 일을 완료로 표시해요. 같은 글에 이미 연결된 일이 있으면 기존 기록을 사용해요.</p>
        </Dialog>
      )}
      {open === 'posted' && post.task && (
        <Dialog title="게시할 일을 연결했어요." size="post" onClose={() => setOpen(null)}
          actions={<><Button size={44} href={back}>대화로 돌아가기</Button><Button size={44} href={paths.schedule}>일정에서 보기</Button><Button size={44} tone="ink" href={paths.docs}>저장된 글 보기</Button></>}>
          <div className="card">
            <p className="t-row-title" style={{ fontSize: 16 }}>{post.task.title}</p>
            <p className="t-control">{dotted(post.task.date)} · {post.task.done ? '게시 완료' : '미완료'} · SNS 홍보</p>
          </div>
          <p className="t-control">글 작성은 완료됐고, 직접 게시할 일은 {post.task.done ? '끝났어요' : '남아 있어요'}.</p>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-AI-22 SNS 게시 이미지 선택 — 참고 제품에 등록된 사진에서 고른다. 원본 제품 사진은 그대로다.
function ImageSelectDialog({ candidates, value, onClose, onApply }) {
  const [ids, setIds] = useState(value.length ? value.map((v) => v.asset_id) : candidates)
  const toggle = (id) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])
  const memo = Object.fromEntries(value.map((v) => [v.asset_id, v.memo]))
  return (
    <Dialog title="게시할 이미지를 선택하세요." size="sns" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={!ids.length}
        onClick={() => onApply(ids.map((id) => ({ asset_id: id, memo: memo[id] || '' })))}>선택한 이미지 적용</Button></>}>
      <p className="t-control">참고 제품에 등록된 이미지</p>
      {candidates.length ? (
        <div className="cols-2">
          {candidates.map((id, i) => (
            <div key={id} className="stack-16">
              <Photo src={photoUrl(id)} meta={`제품 사진 ${i + 1}`} width={240} />
              <div><Choice selected={ids.includes(id)} onClick={() => toggle(id)}>게시 이미지로 사용</Choice></div>
            </div>
          ))}
        </div>
      ) : <p className="t-control">참고 제품에 등록된 사진이 없어요. 제품 정보에서 사진을 추가해 주세요.</p>}
      <p className="t-ui">게시 이미지 선택과 순서는 이 SNS 글에만 반영해요. 원본 제품 사진은 유지해요.</p>
    </Dialog>
  )
}

export function SnsEdit({ id, dialog }) {
  const { project } = useWorkspace()
  const res = useLoad(async () => {
    const [post, products] = await Promise.all([getPost(project.id, id), listProducts(project.id)])
    const photos = products.filter((p) => post.product_ids.includes(p.id)).flatMap((p) => p.photo_ids || [])
    const candidates = [...new Set([...photos, ...post.images.map((i) => i.asset_id)])]
    return { post, candidates }
  }, [project.id, id])
  if (res.data) return <Editor key={res.data.post.id} initial={res.data.post} candidates={res.data.candidates} dialog={dialog} />
  return <Shell section="chat"><div className="container"><LoadState res={res} /></div></Shell>
}
