// AI-16 SNS 글 작성 조건 · AI-17 SNS 글 편집 · AI-18 저장 완료 · AI-19 게시할 날짜 · AI-20 일정 추가 완료 · AI-22 게시 사진 선택
// 백엔드: /projects/{id}/sns-posts. 조건으로 글을 만들면 서버가 AI 초안을 채우고, 저장(status saved)한 글에 게시할 일을 연결한다.
import { useCallback, useEffect, useState } from 'react'
import { go } from '../lib/router.js'
import { useProject, useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { listConversations } from '../api/chat.js'
import { listProducts, photoUrl } from '../api/products.js'
import { LENGTHS, PURPOSES, TONES, createPost, getPost, linkPostTask, listPosts, regeneratePost, savePost } from '../api/sns.js'
import { today } from '../api/tasks.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Icon, Modal, ModalHead, Toast } from '../components/ui.jsx'

const LOADING = '불러오는 중이에요…'
const uniq = (a) => [...new Set(a.filter(Boolean))]
const dot = (d) => String(d || '').replaceAll('-', '.')

function productLine(p) {
  const opts = p.options || []
  return [p.material, uniq(opts.map((o) => o.color)).join('·'), uniq(opts.map((o) => o.size)).join('·')].filter(Boolean).join(' / ')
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

/* AI-16 */
export function SnsSetup({ query = {} }) {
  const project = useProject()
  const products = useLoad(() => listProducts(project.id), [project.id])
  const posts = useLoad(() => listPosts(project.id), [project.id])
  const convs = useLoad(() => (query.conv ? listConversations(project.id) : Promise.resolve([])), [project.id, query.conv])
  const [purpose, setPurpose] = useState([PURPOSES[0]])
  const [tone, setTone] = useState([TONES[0]])
  const [length, setLength] = useState(['보통'])
  const [extra, setExtra] = useState('제품의 색과 소재를 소개하고, 일상의 착용 장면을 담아주세요.')
  const [picked, setPicked] = useState(query.product || null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const all = products.data || []
  // 서버는 등록 완료한 제품만 참고 제품으로 받는다.
  const list = all.filter((p) => p.status === 'registered')
  const product = list.find((p) => p.id === picked) || list[0]
  const source = (convs.data || []).find((c) => c.id === query.conv)
  const recent = (posts.data || []).slice(0, 5)

  const create = async () => {
    setBusy(true)
    setError('')
    try {
      const created = await createPost(project.id, {
        product_ids: product ? [product.id] : [],
        purpose: purpose[0] || PURPOSES[0],
        tone: tone[0] || TONES[0],
        length: length[0] || '보통',
        request: extra.trim(),
        conversation_id: query.conv || null,
      })
      go(`/chat/sns/edit?${new URLSearchParams({ id: created.id, ...(created.draft_error ? { draft_error: '1' } : {}) })}`)
    } catch (err) {
      setBusy(false)
      setError(err.message)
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
              {busy ? '초안 만드는 중…' : '초안 만들기'}
            </Button>
          </>
        }
      >
        {recent.length > 0 && (
          <div className="card">
            <p className="t-16sb">작성한 SNS 글</p>
            <div className="col g8">
              {recent.map((p) => (
                <div key={p.id} className="row g12">
                  <p className="t-16r grow">{p.title || 'SNS 글'}</p>
                  <p className="t-14r c-secondary">{p.status === 'saved' ? (p.task_id ? '저장됨 · 게시할 일 연결' : '저장됨') : '작성 중'}</p>
                  <Button variant="secondary" size="sm" onClick={() => go(`/chat/sns/edit?id=${p.id}`)}>
                    열기
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
        {posts.error && <p className="field__error">{`작성한 글을 불러오지 못했어요. ${posts.error.message}`}</p>}
        <div className="col g24">
          <p className="t-16sb">글의 목적</p>
          <ChipGroup options={PURPOSES} value={purpose} onChange={setPurpose} multiple={false} />
        </div>
        <div className="col g24">
          <p className="t-16sb">말투</p>
          <ChipGroup options={TONES} value={tone} onChange={setTone} multiple={false} />
          <p className="t-14r">브랜드에 기록한 표현과 피할 표현을 참고해요.</p>
        </div>
        <div className="col g24">
          <p className="t-16sb">길이</p>
          <ChipGroup options={LENGTHS} value={length} onChange={setLength} multiple={false} />
        </div>
        <FormField multiline label="추가 요청" value={extra} onChange={setExtra} />
        <div className="card">
          <p className="t-16sb">{product ? '참고 제품 1개' : '참고 제품'}</p>
          {products.loading && <p className="t-14r">{LOADING}</p>}
          {products.error && <p className="field__error">{products.error.message}</p>}
          {products.data && list.length === 0 && (
            <>
              <p className="t-14r">
                {all.length
                  ? '등록을 마친 제품만 참고할 수 있어요. 제품 정보를 마저 채우면 사진과 정보를 함께 참고해요.'
                  : '아직 등록한 제품이 없어요. 제품을 등록하면 사진과 정보를 함께 참고해요.'}{' '}
                지금은 브랜드 정보로 초안을 만들어요.
              </p>
              <div>
                <Button variant="secondary" onClick={() => go('/products')}>
                  제품 관리로 가기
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
                  <p className="t-14r">제품에 등록된 사진 · 게시 이미지로 먼저 넣어요</p>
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
        제품에 등록된 이미지 · 고른 순서대로 게시해요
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
                {sel.includes(ph.id) ? `게시 이미지 ${sel.indexOf(ph.id) + 1}` : '선택'}
              </button>
            </div>
          </div>
        ))}
      </div>
      <p className="t-13r">제품의 원본 사진은 그대로 두고, 이 글에 넣을 사진과 순서만 정해요.</p>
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
      <p className="t-16r">본문·해시태그·게시 이미지를 저장했어요. 복사해서 게시하거나 게시할 날짜를 정해보세요.</p>
      <p className="t-13r">게시 준비 완료 · SNS에 직접 게시한 뒤 할 일을 완료로 표시해요.</p>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => go(backTo)}>
          대화로 돌아가기
        </Button>
        <Button variant="secondary" onClick={() => go('/chat/sns')}>
          작성한 글 보기
        </Button>
        <Button onClick={onSchedule}>게시할 날짜 정하기</Button>
      </div>
    </Modal>
  )
}

function PostDateDialog({ title, postId, onClose, onDone }) {
  const project = useProject()
  const [task, setTask] = useState('SNS 소개글 직접 게시')
  const [date, setDate] = useState(today())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    setBusy(true)
    setError('')
    try {
      onDone(await linkPostTask(project.id, postId, { title: task.trim(), date }))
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
      <p className="t-16r">작업 일정에 날짜를 추가해요. SNS에 자동 게시되지 않으며, 날짜는 일정에서 바꿀 수 있어요.</p>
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
      <ModalHead title={task.existing ? '이미 연결된 일정이 있어요' : '작업 일정에 추가했어요'} onClose={onClose} />
      <div className="card card--r8">
        <p className="t-18sb">{task.title}</p>
        <p className="t-16r">{`${dot(task.date)} · ${task.done ? '완료' : '미완료'}`}</p>
      </div>
      <p className="t-13r">
        {task.existing ? '이 글에는 게시할 일이 하나만 연결돼요. 날짜는 일정에서 바꿀 수 있어요.' : '게시 자료는 준비됐어요. SNS에 직접 게시한 뒤 할 일을 완료로 표시해주세요.'}
      </p>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => go(backTo)}>
          대화로 돌아가기
        </Button>
        <Button onClick={() => go('/schedule')}>일정에서 확인</Button>
      </div>
    </Modal>
  )
}

const saveErrorText = (err) =>
  err.status === 409 ? '다른 곳에서 이 글을 고쳤어요. 새로고침한 뒤 다시 저장해주세요.' : err.message

/* AI-17 ~ AI-22   ?id=  SNS 글 편집 */
export function SnsEdit({ query = {} }) {
  const project = useProject()
  const { projectBrand } = useSession()
  const pid = project.id
  const products = useLoad(() => listProducts(pid), [pid])
  const [post, setPost] = useState(null)
  const [loadError, setLoadError] = useState(query.id ? '' : '열 글이 없어요.')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [tags, setTags] = useState('')
  const [images, setImages] = useState([]) // asset id 순서
  const [dialog, setDialog] = useState(null)
  const [task, setTask] = useState(null)
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState('') // saving · regenerating
  const [saveError, setSaveError] = useState('')
  const [draftError, setDraftError] = useState(query.draft_error ? 'AI 초안을 만들지 못했어요. 본문을 직접 쓰거나 다시 만들어 주세요.' : '')
  const hideToast = useCallback(() => setToast(''), [])

  useEffect(() => {
    if (!query.id) return
    let alive = true
    getPost(pid, query.id).then(
      (p) => {
        if (!alive) return
        setPost(p)
        setTitle(p.title || '')
        setBody(p.body || '')
        setTags(p.hashtags || '')
        setImages((p.images || []).map((i) => i.asset_id))
      },
      (err) => alive && setLoadError(err.status === 404 ? '글을 찾지 못했어요. 휴지통으로 옮겨졌거나 다른 프로젝트의 글이에요.' : err.message),
    )
    return () => {
      alive = false
    }
  }, [pid, query.id])

  const list = products.data || []
  const product = list.find((p) => post?.product_ids?.includes(p.id))
  const photos = uniq([...list.flatMap((p) => p.photo_ids || []), ...images]).map((id) => {
    const owner = list.find((p) => p.photo_ids?.includes(id))
    return { id, label: owner ? `${owner.name || '제품'} · 사진 ${owner.photo_ids.indexOf(id) + 1}` : '게시 이미지' }
  })
  const label = (id) => photos.find((x) => x.id === id)?.label || '게시 이미지'
  const shownTitle = title.trim() || post?.title || 'SNS 글'
  const backTo = post?.conversation_id ? `/chat/c/${post.conversation_id}` : '/chat'
  const linked = post?.task?.status === 'active' ? post.task : null
  const memo = (id) => post?.images?.find((i) => i.asset_id === id)?.memo || ''

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tags.trim() ? `${body.trim()}\n\n${tags.trim()}` : body.trim())
      setToast('복사했어요.')
    } catch {
      setToast('복사하지 못했어요.')
    }
  }
  const regenerate = async () => {
    setBusy('regenerating')
    setSaveError('')
    try {
      const p = await regeneratePost(pid, post.id, post.revision)
      setPost((old) => ({ ...p, task: old.task }))
      setBody(p.body || '')
      setTags(p.hashtags || '')
      setDraftError('')
      setToast('초안을 다시 만들었어요.')
    } catch (err) {
      setSaveError(saveErrorText(err))
    }
    setBusy('')
  }
  const save = async () => {
    setBusy('saving')
    setSaveError('')
    try {
      const p = await savePost(pid, post.id, {
        revision: post.revision,
        title: shownTitle,
        body,
        hashtags: tags,
        images: images.map((id) => ({ asset_id: id, memo: memo(id) })),
        status: 'saved',
      })
      setPost((old) => ({ ...p, task: old.task }))
      setTitle(p.title || '')
      setDialog('saved')
    } catch (err) {
      setSaveError(saveErrorText(err))
    }
    setBusy('')
  }

  const condition = post ? `${post.purpose} · ${post.tone === '브랜드 말투 사용' ? '브랜드 말투' : post.tone}` : ''
  const overlay =
    dialog === 'photos' ? (
      <PhotoSelectDialog
        photos={photos}
        selected={images}
        productId={product?.id}
        onClose={() => setDialog(null)}
        onApply={(sel) => {
          setImages(sel)
          setDialog(null)
        }}
      />
    ) : dialog === 'saved' ? (
      <SavedDialog title={shownTitle} backTo={backTo} onClose={() => setDialog(null)} onSchedule={() => setDialog('date')} />
    ) : dialog === 'date' ? (
      <PostDateDialog
        title={shownTitle}
        postId={post.id}
        onClose={() => setDialog(null)}
        onDone={(res) => {
          setTask(res.task)
          setPost(res.post)
          setDialog('done')
        }}
      />
    ) : dialog === 'done' ? (
      <PostDoneDialog task={task} backTo={backTo} onClose={() => setDialog(null)} />
    ) : null

  if (!post) {
    return (
      <AppShell scope="project" active="chat">
        <SnsLayout title="SNS 글" footer={null}>
          {loadError ? (
            <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
              <p className="t-16sb">글을 불러오지 못했어요.</p>
              <p className="t-14r">{loadError}</p>
              <div>
                <Button size="sm" onClick={() => go('/chat/sns')}>
                  SNS 글 준비로 가기
                </Button>
              </div>
            </div>
          ) : (
            <p className="t-16r">{LOADING}</p>
          )}
        </SnsLayout>
      </AppShell>
    )
  }

  const saved = post.status === 'saved'
  const missing = !body.trim() ? '본문을 입력해주세요.' : images.length === 0 ? '게시 이미지를 1개 이상 골라주세요.' : ''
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
              <p className="t-14r grow">{missing || '사진·문구·가격·날짜를 확인한 뒤 저장해주세요.'}</p>
            )}
            <Button variant="secondary" icon="copy" disabled={!body.trim()} onClick={copy}>
              본문·해시태그 복사
            </Button>
            {saved && (
              <Button variant="secondary" icon="calendar-plus" disabled={!!busy} onClick={() => setDialog('date')}>
                {linked ? '게시할 일 보기' : '게시할 날짜 정하기'}
              </Button>
            )}
            <Button disabled={!!missing || !!busy} onClick={save}>
              {busy === 'saving' ? '저장하는 중…' : '확인하고 저장'}
            </Button>
          </>
        }
        side={
          <aside className="sns-preview">
            <div className="col g4" style={{ padding: 16 }}>
              <p className="t-16sb">게시물 미리보기</p>
              <p className="t-14r c-secondary">이미지 게시물 · 게시 전 확인</p>
            </div>
            {images[0] && <img src={photoUrl(images[0])} alt="" style={{ width: '100%', height: 312, objectFit: 'cover' }} />}
            <div className="col g12" style={{ padding: 16 }}>
              <p className="t-16sb">{projectBrand?.name || project.name}</p>
              <p className="t-16r pre">{body || '본문을 입력하면 여기에 보여요.'}</p>
              <p className="t-14r c-secondary">{tags}</p>
              <p className="t-13r c-secondary">실제 채널에서는 이미지와 글이 다르게 표시될 수 있어요.</p>
              <div className="col g8" style={{ padding: 12, background: 'var(--ax-bg-subtle)', borderRadius: 8 }}>
                <p className="t-14r c-secondary">작성 조건</p>
                <p className="t-16r">
                  {condition}
                  <br />
                  {`${post.length} 길이${product ? ` · ${product.name}` : ''}`}
                </p>
                <p className="t-14r c-secondary">저장한 뒤 게시할 날짜를 정할 수 있어요.</p>
              </div>
              <p className="t-14r c-secondary">
                {linked
                  ? `게시할 일 · ${linked.title} · ${dot(linked.date)} · ${linked.done ? '게시 완료' : '미완료'}`
                  : saved
                    ? '저장됨 → 게시할 날짜 정하기'
                    : '작성 중 → 확인하고 저장 → 게시 준비'}
              </p>
            </div>
          </aside>
        }
      >
        {draftError && (
          <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
            <p className="t-16sb">초안을 받지 못했어요.</p>
            <p className="t-14r">{draftError}</p>
          </div>
        )}
        <div className="row g12">
          <p className="t-14r grow">
            {busy === 'regenerating' ? (
              <span className="row g8">
                <Icon name="loader" size={16} className="spin" />
                같은 조건으로 초안을 다시 만들고 있어요.
              </span>
            ) : (
              '같은 작성 조건으로 본문과 해시태그를 다시 만들 수 있어요. 직접 고친 본문은 바뀌어요.'
            )}
          </p>
          <Button variant="secondary" icon="refresh-cw" disabled={!!busy} onClick={regenerate}>
            다시 만들기
          </Button>
        </div>
        <FormField label="글 제목 · 내부용" value={title} onChange={setTitle} />
        <div className="row between">
          <p className="t-14r">{`게시 이미지 ${images.length}개`}</p>
          <Button variant="secondary" onClick={() => setDialog('photos')}>
            사진 추가·선택
          </Button>
        </div>
        <div className="row-top g16 wrap">
          {images.map((id) => (
            <div key={id} className="col g8" style={{ width: 340 }}>
              <img src={photoUrl(id)} alt={label(id)} style={{ width: '100%', height: 248, objectFit: 'cover', borderRadius: 12 }} />
              <div className="row g8">
                <p className="t-14r grow">{label(id)}</p>
                <Button variant="text" size="xs" onClick={() => setImages(images.filter((x) => x !== id))}>
                  제외
                </Button>
              </div>
            </div>
          ))}
          {products.loading && images.length === 0 && <p className="t-14r c-secondary">{LOADING}</p>}
          {!products.loading && images.length === 0 && (
            <p className="t-14r c-secondary">{photos.length ? '게시할 사진을 선택해주세요.' : '제품에 등록된 사진이 없어요. 제품 정보에서 사진을 추가할 수 있어요.'}</p>
          )}
        </div>
        <p className="t-14r">사진은 제품에 등록된 원본을 써요. 저장하면 본문·해시태그와 게시 이미지 순서가 함께 남아요.</p>
        <FormField multiline label="게시 캡션 · 공개" value={body} onChange={setBody} />
        <FormField label="해시태그" value={tags} onChange={setTags} />
      </SnsLayout>
      {toast && <Toast onDone={hideToast}>{toast}</Toast>}
    </AppShell>
  )
}
