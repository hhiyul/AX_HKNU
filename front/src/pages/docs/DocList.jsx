// LIB-01 문서 · 작성 전 / LIB-02 전체 문서 관리 / DOC-01 새 문서 · 제공 양식 선택(모달, /docs/new)
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button } from '../../ui/kit.jsx'
import { Modal } from '../../ui/overlay.jsx'
import { alive, useStore } from '../../data/store.js'
import { go, replace } from '../../lib/router.js'
import { DOC_KINDS } from '../../data/docSteps.js'
import { Choice, DocTabs, useScoped } from './parts.jsx'
import { STATUS, ago, docMeta, inFilter, md, reviewState } from './lib.js'
import './docs.css'

const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'funding', label: '펀딩' },
  { value: 'plan', label: '사업계획서' },
  { value: 'sns', label: 'SNS 글' },
]
const STATES = [
  { value: 'all', label: '전체 상태' },
  { value: 'draft', label: '작성 중' },
  { value: 'review', label: '검토 필요' },
  { value: 'done', label: '작성 완료' },
]

export default function DocList({ query = {}, newDoc }) {
  const [scope, setScope] = useState('mine')
  const { brand, projects, docs, refs } = useScoped(scope)
  const tasks = useStore((s) => alive(s.tasks))
  const [q, setQ] = useState('')
  const [state, setState] = useState('all')
  const [menu, setMenu] = useState(false)
  const [sort, setSort] = useState('recent')
  const filter = query.kind || 'all'

  const text = q.trim()
  const list = docs
    .filter((d) => inFilter(d, filter))
    .filter((d) => state === 'all' || (d.status || 'draft') === state)
    .filter((d) => !text || `${d.title} ${JSON.stringify(d.steps || {})}`.includes(text))
    .sort((a, b) => (sort === 'name' ? a.title.localeCompare(b.title, 'ko') : String(b.updatedAt).localeCompare(String(a.updatedAt))))
  const count = (f) => docs.filter((d) => inFilter(d, f)).length
  const empty = docs.length === 0

  const setFilter = (f) => replace(f === 'all' ? '/docs' : `/docs?kind=${f}`)

  return (
    <AppShell
      nav="docs"
      title={empty ? '첫 문서를 만들어보세요' : '문서를 한곳에서 관리하세요'}
      subtitle={empty ? '등록한 제품을 활용해 펀딩 문서·사업계획서·SNS 글을 작성할 수 있어요.' : undefined}
    >
      <div className="dc-page">
        <div className="dc-tools">
          <DocTabs tab="docs" scope={scope} onScope={setScope} docCount={docs.length} refCount={refs.length} brandName={brand?.name} />
          <div className="dc-search">
            <input
              className="dc-search__input"
              type="search"
              aria-label="문서 검색"
              placeholder="제목이나 내용을 입력하세요."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <Button variant={empty ? 'secondary' : 'primary'} onClick={() => go('/docs/new')}>
              새 문서
            </Button>
          </div>
        </div>

        {empty ? (
          <>
            <div className="dc-empty-box">
              <p className="t-20s">아직 작성한 문서가 없어요.</p>
              <p className="t-14r">필요한 양식을 고르고, 활용할 제품을 선택해 시작하세요.</p>
              <Button variant="primary" onClick={() => go('/docs/new')}>
                새 문서 만들기
              </Button>
            </div>
            <p className="t-16r">작성 중인 문서를 이어 쓰고, 검토 결과·남은 할 일·완료 문서를 같은 곳에서 확인할 수 있어요.</p>
          </>
        ) : (
          <>
            <div className="dc-filters">
              {FILTERS.map((f) => (
                <Choice key={f.value} pressed={filter === f.value} onClick={() => setFilter(f.value)}>
                  {f.label} {count(f.value)}
                </Choice>
              ))}
              <div style={{ position: 'relative' }}>
                <Choice pressed={state !== 'all'} aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu((v) => !v)}>
                  {STATES.find((s) => s.value === state).label}
                </Choice>
                {menu && (
                  <div className="hf-popover dc-menu" role="menu">
                    {STATES.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        role="menuitemradio"
                        aria-checked={state === s.value}
                        aria-pressed={state === s.value}
                        onClick={() => {
                          setState(s.value)
                          setMenu(false)
                        }}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="dc-filters__end">
                <button type="button" className="dc-link" style={{ color: 'var(--ax-text-primary)', fontWeight: 400 }} onClick={() => setSort((v) => (v === 'recent' ? 'name' : 'recent'))}>
                  {sort === 'recent' ? '최근 수정순' : '이름순'}
                </button>
              </div>
            </div>

            {list.length === 0 ? (
              <div className="dc-empty-box">
                <p className="t-16s">조건에 맞는 문서가 없어요.</p>
                <p className="t-14r">검색어나 필터를 바꿔 보세요.</p>
              </div>
            ) : (
              <div className="dc-list">
                {list.map((d) => (
                  <DocRow key={d.id} doc={d} projects={projects} tasks={tasks} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
      {newDoc && <NewDocModal onClose={() => go('/docs')} />}
    </AppShell>
  )
}

function DocRow({ doc, projects, tasks }) {
  const r = reviewState(doc)
  const status = doc.status || 'draft'
  const open = tasks.filter((t) => t.source?.kind === 'doc' && t.source?.id === doc.id && t.status !== 'done')
  const sns = doc.kind === 'sns'
  return (
    <div className="dc-doc">
      <div className="dc-doc__id">
        <strong className="t-18s">{doc.title}</strong>
        <span className="t-14r">{docMeta(doc, projects)}</span>
        <span className="t-14r">최근 수정 · {ago(doc.updatedAt)}</span>
      </div>
      <div className="dc-doc__state">
        <span className="t-16r">{STATUS[status]}</span>
        <span className="t-14r">{sns && status === 'done' ? '본문·이미지 확인 완료' : `검토 ${status === 'done' ? r.total : r.checked}/${r.total}`}</span>
      </div>
      <div className="dc-doc__tasks">
        <span className="t-16r">{open.length ? `${sns ? '게시할 일' : '남은 할 일'} ${open.length}개` : '남은 할 일 없음'}</span>
        <span className="t-14r">{open[0] ? (sns ? `${md(open[0].date)} · 직접 게시` : open[0].title) : '\u00a0'}</span>
      </div>
      <Button onClick={() => go(`/docs/${doc.id}`)}>관리하기</Button>
    </div>
  )
}

const TEMPLATES = [
  { kind: 'funding', body: '현재 프로젝트 · 제품 소개·리워드·제작·배송', go: '펀딩 양식 선택' },
  { kind: 'projectPlan', body: '현재 프로젝트 · 브랜드 소개와 타 제품 라인업 포함', go: '프로젝트 양식 선택' },
  { kind: 'brandPlan', body: '브랜드 전체 · 프로젝트·제품 전체 포함 후 제외 가능', go: '브랜드 양식 선택' },
  { kind: 'sns', body: '현재 프로젝트 · 목적·말투·길이 설정 후 초안 작성', go: 'SNS 초안 준비' },
]

function NewDocModal({ onClose }) {
  return (
    <Modal title="어떤 문서를 만들까요?" onClose={onClose} width={960}>
      <p className="t-16r" style={{ marginTop: -16 }}>
        제공하는 양식을 고르고, 활용할 제품과 자료를 선택해 시작하세요.
      </p>
      <div className="dc-templates">
        {TEMPLATES.map((t) => (
          <button key={t.kind} type="button" className="dc-template" onClick={() => go(`/docs/new/${t.kind}`)}>
            <span className="dc-stack" style={{ gap: 12 }}>
              <strong className="t-18s">{t.kind === 'funding' ? DOC_KINDS.funding.label : DOC_KINDS[t.kind].label}</strong>
              <span className="t-16r">{t.body}</span>
            </span>
            <span className="dc-template__go">
              {t.go} <ArrowRight size={16} aria-hidden />
            </span>
          </button>
        ))}
      </div>
      <p className="t-14r">제품 정보 입력을 마친 제품을 문서에 활용할 수 있어요.</p>
    </Modal>
  )
}
