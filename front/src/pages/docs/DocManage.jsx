// LIB-04 펀딩 / LIB-05 프로젝트 사업계획서 / LIB-06 브랜드 사업계획서 / LIB-07 SNS 글 — 문서 관리하기
// DOC-21 문서에 연결된 할 일(모달)
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty, Field, Input } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { alive, patch, remove, restore, simulate, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { stepDone } from '../../data/docSteps.js'
import { Choice, Footer, Pick } from './parts.jsx'
import { STATUS, docMeta, md, reviewState, stepBlocks, stepsOf } from './lib.js'
import './docs.css'

export default function DocManage({ params }) {
  const doc = useStore((s) => alive(s.docs).find((d) => d.id === params.id))
  if (!doc) return <Missing />
  return <Manage key={doc.id} doc={doc} />
}

export function Missing() {
  return (
    <AppShell nav="docs" title="문서를 찾을 수 없어요">
      <div className="dc-box">
        <Empty title="지웠거나 다른 프로젝트의 문서예요." body="문서 목록에서 다시 골라 주세요." action={<Button onClick={() => go('/docs')}>문서 목록</Button>} />
      </div>
    </AppShell>
  )
}

// 문서 본문에서 앞부분 글만 뽑기
function firstText(doc) {
  for (const s of stepsOf(doc)) {
    if (!stepDone(doc, s.key)) continue
    // 사진 단계는 건너뛰고 첫 글 단계를 보여 준다 (SNS 글은 본문·이미지가 한 단계)
    if (doc.kind !== 'sns' && s.fields?.some((f) => f.type === 'images')) continue
    const blocks = stepBlocks(s, doc.steps[s.key], doc)
    const text = blocks.filter((b) => b.t === 'p' || b.t === 'ul').map((b) => (b.t === 'p' ? b.text : b.items.join(' · '))).join('\n')
    const imgs = blocks.filter((b) => b.t === 'img').flatMap((b) => b.items)
    if (text || imgs.length) return { label: doc.kind === 'sns' ? '게시 본문' : s.label, text, imgs }
  }
  return null
}

function plainText(doc) {
  return stepsOf(doc)
    .flatMap((s) => (stepDone(doc, s.key) ? stepBlocks(s, doc.steps[s.key], doc) : []))
    .map((b) => (b.t === 'p' ? b.text : b.t === 'ul' ? b.items.join('\n') : ''))
    .filter(Boolean)
    .join('\n\n')
}

function Manage({ doc }) {
  const { project } = useCurrent()
  const projects = useStore((s) => alive(s.projects))
  const products = useStore((s) => alive(s.products)).filter((p) => (doc.productIds || []).includes(p.id))
  const refs = useStore((s) => alive(s.references)).filter((r) => (r.docIds || []).includes(doc.id))
  const tasks = useStore((s) => alive(s.tasks)).filter((t) => t.source?.kind === 'doc' && t.source?.id === doc.id)
  const [title, setTitle] = useState(doc.title)
  const [purpose, setPurpose] = useState(doc.purpose || '')
  const [err, setErr] = useState('')
  const [saving, setSaving] = useState(false)
  const [task, setTask] = useState(null)

  const r = reviewState(doc)
  const status = doc.status || 'draft'
  const done = status === 'done'
  const sns = doc.kind === 'sns'
  const content = firstText(doc)
  const dirty = title !== doc.title || purpose !== (doc.purpose || '')
  const purposes = [...new Set([doc.purpose, ...(project?.outputs || [])].filter(Boolean))]
  const editPath = sns ? `/sns/${doc.id}` : `/docs/${doc.id}/edit/${Math.max(1, doc.step || 1)}`

  const issues = [r.missing.length && '필수 항목 누락', r.unsure.length && '미확정 정보', r.toCheck.length && '직접 확인 필요'].filter(Boolean)

  async function save() {
    if (!title.trim()) {
      setErr('문서 제목을 입력해 주세요.')
      return
    }
    setErr('')
    setSaving(true)
    try {
      await simulate()
      patch('docs', doc.id, { title: title.trim(), purpose })
      toast('문서 정보를 저장했어요.')
    } catch (e) {
      toast(e.message, { tone: 'error' })
    } finally {
      setSaving(false)
    }
  }

  function trash() {
    remove('docs', doc.id)
    go('/docs')
    toast('문서를 휴지통으로 옮겼어요.', { action: '되돌리기', onAction: () => restore('docs', doc.id) })
  }

  function copyPost() {
    const text = plainText(doc)
    if (!text) return toast('복사할 본문이 아직 없어요.', { tone: 'error' })
    navigator.clipboard?.writeText(text).then(
      () => toast('본문·해시태그를 복사했어요.'),
      () => toast('복사하지 못했어요. 다시 시도해 주세요.', { tone: 'error' }),
    )
  }

  function downloadImages() {
    const imgs = stepsOf(doc)
      .flatMap((s) => (stepDone(doc, s.key) ? stepBlocks(s, doc.steps[s.key], doc) : []))
      .filter((b) => b.t === 'img')
      .flatMap((b) => b.items)
      .filter((x) => x.src)
    if (!imgs.length) return toast('내려받을 게시 이미지가 없어요.', { tone: 'error' })
    imgs.forEach((x, i) => {
      const a = document.createElement('a')
      a.href = x.src
      a.download = `${doc.title}-${i + 1}`
      a.click()
    })
    toast(`게시 이미지 ${imgs.length}장을 내려받았어요.`)
  }

  return (
    <AppShell nav="docs" title={doc.title} subtitle={docMeta(doc, projects)}>
      <div className="dc-page dc-page--footer">
        <div className="dc-row">
          <Button onClick={() => go('/docs')}>문서 목록</Button>
          <Button onClick={() => go(editPath)}>{sns ? '글 편집' : '내용 편집'}</Button>
          <Button onClick={() => go(`/docs/${doc.id}/review`)}>{done ? '검토 결과' : '검토하기'}</Button>
          <span className="dc-grow dc-right t-16r">{STATUS[status]}</span>
        </div>

        <div className="dc-box">
          <div className="dc-row">
            <strong className="t-16s dc-grow">작성·검토 상태</strong>
            <span className="t-16r" style={{ width: 240 }}>
              {sns && done ? '본문·게시 이미지 확인 완료' : `${done ? r.total : r.checked}/${r.total} 항목 확인 완료`}
            </span>
          </div>
          <p className="t-16r">
            {done
              ? sns
                ? '필수 항목인 본문과 이미지가 준비됐어요.'
                : '모든 작성 항목과 검토 결과를 확인했어요.'
              : issues.length
                ? issues.join(' · ')
                : '모든 항목을 확인했어요. 검토 화면에서 완료할 수 있어요.'}
          </p>
          <p className="t-14r">{done ? '문서 작성은 완료됐어요. 남은 실행할 일은 별도로 관리해요.' : '확인할 내용을 모두 작성하고 직접 검토하면 완료로 표시할 수 있어요.'}</p>
        </div>

        <section className="dc-stack dc-gap-24">
          <h2 className="t-16s">문서 내용</h2>
          <div className="dc-box">
            {content ? (
              <>
                <strong className="t-18s">{content.label}</strong>
                {content.text && (
                  <p className="t-16r" style={{ whiteSpace: 'pre-line', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {content.text}
                  </p>
                )}
                {sns && content.imgs.length > 0 && (
                  <div className="dc-row dc-wrap">
                    {content.imgs.slice(0, 4).map((x, i) => (
                      <span key={i} className="t-14r">
                        내부 메모: {x.caption}
                      </span>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <strong className="t-18s">아직 저장한 내용이 없어요.</strong>
                <p className="t-14r">내용 편집에서 항목을 작성하면 여기에 보여요.</p>
              </>
            )}
          </div>
          {sns && content?.imgs.length > 0 && <p className="t-14r">이미지별 메모는 게시용 복사·다운로드에 포함하지 않아요.</p>}
        </section>

        <section className="dc-stack dc-gap-24">
          <h2 className="t-16s">참고한 제품·자료</h2>
          <div className="dc-row dc-wrap">
            {products.map((p) => (
              <Button key={p.id} onClick={() => go(`/products/${p.id}`)}>
                {p.name} · 제품 정보
              </Button>
            ))}
            {refs.map((x) => (
              <Button key={x.id} onClick={() => go(`/docs/refs/${x.id}`)}>
                {x.title}
              </Button>
            ))}
            <button type="button" className="dc-link" onClick={() => go('/docs/refs')}>
              참고 자료 보기
            </button>
          </div>
          <p className="t-14r">제품 정보·원본 자료의 위치와 연결을 유지해요.</p>
        </section>

        <section className="dc-stack dc-gap-24">
          <h2 className="t-16s">문서 정보</h2>
          <Field label="문서 제목" error={err}>
            {({ id, invalid }) => <Input id={id} large invalid={invalid} value={title} onChange={(e) => setTitle(e.target.value)} />}
          </Field>
          <div className="dc-row dc-wrap">
            <span className="t-16r" style={{ width: 120 }}>
              연결된 목적
            </span>
            {purposes.length ? (
              purposes.map((p) => (
                <Pick key={p} pressed={purpose === p} onClick={() => setPurpose(purpose === p ? '' : p)}>
                  {p}
                </Pick>
              ))
            ) : (
              <Pick pressed>{doc.kind === 'brandPlan' ? '브랜드 사업' : '공통 문서'}</Pick>
            )}
          </div>
        </section>

        <section className="dc-stack dc-gap-24">
          <h2 className="t-16s">연결된 할 일</h2>
          {tasks.length ? (
            tasks.map((t) => (
              <button key={t.id} type="button" className="dc-task" onClick={() => setTask(t)}>
                <strong className="t-18s">{t.title}</strong>
                <span className="t-14r">
                  {md(t.date)} · {t.status === 'done' ? '완료' : '미완료'}
                </span>
              </button>
            ))
          ) : (
            <p className="t-14r">연결된 할 일이 없어요. 검토를 마치면 남은 실행할 일을 정리할 수 있어요.</p>
          )}
        </section>

        <div className="dc-box">
          <h2 className="t-16s">{sns ? '게시 준비' : '내려받기'}</h2>
          {sns ? (
            <>
              <div className="dc-row">
                <Button onClick={copyPost}>본문·해시태그 복사</Button>
                <Button onClick={downloadImages}>게시 이미지 내려받기</Button>
              </div>
              <p className="t-14r">SNS에 직접 게시한 뒤, 연결된 게시할 일을 완료로 표시하세요.</p>
            </>
          ) : done ? (
            <>
              <div>
                <Button onClick={() => go(`/docs/${doc.id}/preview`)}>미리보기·다운로드</Button>
              </div>
              <p className="t-14r">제공 양식 유지 · Word / PDF</p>
            </>
          ) : (
            <>
              <div>
                <Button onClick={() => go(`/docs/${doc.id}/preview`)}>미리보기</Button>
              </div>
              <div>
                <Button disabled>Word·PDF 내려받기</Button>
              </div>
              <p className="t-14r">모든 항목의 작성·검토를 완료하면 내려받을 수 있어요.</p>
            </>
          )}
        </div>

        <div>
          <Button variant="ghost" onClick={trash}>
            휴지통으로 이동
          </Button>
        </div>
      </div>

      <Footer text={dirty ? '저장하지 않은 변경 내용이 있어요.' : done ? '문서 작성 완료 · 연결된 실행할 일은 별도 관리' : `${STATUS[status]} · 변경 내용 저장됨`}>
        <Button onClick={() => go('/docs')}>문서 목록</Button>
        <Button loading={saving} disabled={saving} onClick={save}>
          {saving ? '저장 중' : '문서 정보 저장'}
        </Button>
      </Footer>

      {task && <TaskModal task={task} doc={doc} onClose={() => setTask(null)} />}
    </AppShell>
  )
}

const REPEAT = [
  { value: 'none', label: '없음' },
  { value: 'weekly', label: '매주' },
  { value: 'monthly', label: '매월' },
]

function TaskModal({ task, doc, onClose }) {
  const [title, setTitle] = useState(task.title)
  const [date, setDate] = useState(task.date || '')
  const [repeat, setRepeat] = useState(task.repeat || 'none')
  const keep = (extra = {}) => patch('tasks', task.id, { title: title.trim() || task.title, date: date || null, repeat, ...extra })
  return (
    <Modal
      title="연결된 할 일"
      onClose={onClose}
      actions={
        <>
          <Button
            onClick={() => {
              keep()
              onClose()
            }}
          >
            문서로 돌아가기
          </Button>
          <Button
            variant="primary"
            disabled={task.status === 'done'}
            onClick={() => {
              keep({ status: 'done' })
              toast('할 일을 완료로 표시했어요.')
              onClose()
            }}
          >
            {task.status === 'done' ? '완료한 할 일' : '완료로 표시'}
          </Button>
        </>
      }
    >
      <p className="t-16r" style={{ marginTop: -16 }}>
        출처 · {doc.title}
      </p>
      <Field label="할 일">{({ id }) => <Input id={id} large value={title} onChange={(e) => setTitle(e.target.value)} />}</Field>
      <Field label="날짜" hint={date ? undefined : '날짜 미정'}>
        {({ id }) => <Input id={id} large type="date" value={date} onChange={(e) => setDate(e.target.value)} />}
      </Field>
      <div className="dc-row">
        <span className="t-16r" style={{ width: 120 }}>
          반복
        </span>
        {REPEAT.map((x) => (
          <Choice key={x.value} pressed={repeat === x.value} onClick={() => setRepeat(x.value)}>
            {x.label}
          </Choice>
        ))}
      </div>
    </Modal>
  )
}
