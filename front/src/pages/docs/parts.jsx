// 문서 관리 화면 공용 조각: 도구 줄, 선택 버튼, 요약 카드, 고정 아래 줄, 문서 한 장
import { Check } from 'lucide-react'
import { alive, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { DOC_KINDS } from '../../data/docSteps.js'
import { docSections } from './lib.js'

export function Choice({ pressed, tall, className = '', children, ...rest }) {
  return (
    <button type="button" className={`dc-choice ${tall ? 'dc-choice--44' : ''} ${className}`} aria-pressed={pressed === undefined ? undefined : !!pressed} {...rest}>
      {children}
    </button>
  )
}

export function Pick({ pressed, block, className = '', children, ...rest }) {
  return (
    <button type="button" className={`dc-pick ${block ? 'dc-pick--block' : ''} ${className}`} aria-pressed={!!pressed} {...rest}>
      {children}
    </button>
  )
}

// 지금 범위에서 보이는 문서·참고 자료 (현재 프로젝트 + 브랜드 공통 / 브랜드 전체)
export function useScoped(scope) {
  const { brand, project } = useCurrent()
  const projects = useStore((s) => alive(s.projects).filter((p) => p.brandId === brand?.id))
  const ids = new Set(projects.map((p) => p.id))
  const keep = (x) => (scope === 'all' ? !x.projectId || ids.has(x.projectId) : !x.projectId || x.projectId === project?.id)
  const docs = useStore((s) => alive(s.docs)).filter(keep)
  const refs = useStore((s) => alive(s.references)).filter(keep)
  return { brand, project, projects, docs, refs }
}

// LIB-02/03 머리 도구: 전체 문서 n · 참고 자료 n · 범위 · 브랜드명
export function DocTabs({ tab, scope, onScope, docCount, refCount, brandName }) {
  return (
    <div className="dc-tabs">
      <Choice pressed={tab === 'docs'} onClick={() => go('/docs')}>
        전체 문서 {docCount}
      </Choice>
      <Choice pressed={tab === 'refs'} onClick={() => go('/docs/refs')}>
        참고 자료 {refCount}
      </Choice>
      <div className="dc-tabs__scope">
        <Choice tall pressed={scope !== 'all'} onClick={() => onScope('mine')}>
          현재 프로젝트 + 브랜드 공통
        </Choice>
        <Choice tall pressed={scope === 'all'} onClick={() => onScope('all')}>
          브랜드 전체 보기
        </Choice>
        <span className="dc-tabs__brand">{brandName}</span>
      </div>
    </div>
  )
}

export function Summary({ items }) {
  return (
    <div className="dc-summary">
      {items.map((x) => (
        <div key={x.title} className="dc-box dc-box--12">
          <strong className="t-18s">{x.title}</strong>
          <span className="t-14r">{x.body}</span>
        </div>
      ))}
    </div>
  )
}

// Figma 'Pinned footer': 화면 아래 고정 줄
export function Footer({ text, children }) {
  return (
    <div className="dc-footer">
      <div className="dc-footer__bar">
        <div className="dc-footer__inner">
          <p className="dc-footer__text">{text}</p>
          {children}
        </div>
      </div>
    </div>
  )
}

export function CheckMark() {
  return (
    <span className="dc-product__check" aria-hidden>
      <Check size={16} strokeWidth={3} />
    </span>
  )
}

function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (b.t === 'h4') return <h4 key={i}>{b.text}</h4>
    if (b.t === 'p') return <p key={i}>{b.text}</p>
    if (b.t === 'ul')
      return (
        <ul key={i}>
          {b.items.map((x, j) => (
            <li key={j}>{x}</li>
          ))}
        </ul>
      )
    if (b.t === 'img')
      return (
        <div key={i} className="dc-imgs">
          {b.items.map((x, j) => (
            <figure key={j} className="dc-img">
              {x.src ? <img src={x.src} alt={x.caption} /> : <span className="dc-img__blank" />}
              <figcaption>{x.caption}</figcaption>
            </figure>
          ))}
        </div>
      )
    if (b.t === 'table')
      return (
        <table key={i} className="dc-table">
          <thead>
            <tr>
              {b.head.map((h, j) => (
                <th key={j} className={b.num[j] ? 'num' : ''}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, j) => (
              <tr key={j}>
                {r.map((c, k) => (
                  <td key={k} className={b.num[k] ? 'num' : ''}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
    return null
  })
}

// 단락 수로 대략 나눠 여러 장으로 보여 준다.
function paginate(sections, perPage) {
  const pages = [[]]
  let weight = 0
  for (const s of sections) {
    const w = 1 + s.blocks.reduce((n, b) => n + (b.t === 'img' ? 4 : b.t === 'table' ? 1 + b.rows.length / 2 : b.t === 'p' ? Math.ceil(b.text.length / 160) : 1), 0)
    if (weight + w > perPage && pages[pages.length - 1].length) {
      pages.push([])
      weight = 0
    }
    pages[pages.length - 1].push(s)
    weight += w
  }
  return pages
}

// 문서 한 장(DOC-30 'Formatted document page'). mini = 모달 안 작은 미리보기
export function Sheets({ doc, brandName, scopeLabel, mini, draft }) {
  const kind = DOC_KINDS[doc.kind]
  const sections = docSections(doc, { draft })
  const pages = paginate(sections, mini ? 6 : 18)
  if (mini) pages.splice(1)
  const status = draft ? '작성 중' : '작성·검토 완료본'
  return pages.map((secs, p) => (
    <article key={p} className={`dc-sheet ${mini ? 'dc-sheet--mini' : ''}`} aria-label={`${p + 1}쪽`}>
      {p === 0 && (
        <>
          <h2>{kind?.group === '사업계획서' ? '사업계획서' : kind?.label || '문서'}</h2>
          {mini ? <h3>{brandName && doc.kind === 'brandPlan' ? brandName : doc.title}</h3> : <h2>{doc.title}</h2>}
          <span className="t-14r">{mini ? `${scopeLabel} · ${draft ? '작성 중' : '작성 완료'}` : status}</span>
          <hr />
        </>
      )}
      {secs.length === 0 && <p className="dc-muted">아직 저장한 내용이 없어요.</p>}
      {secs.map((s, i) => (
        <section key={s.key} className="dc-stack dc-gap-24" style={mini ? { gap: 16 } : undefined}>
          {mini ? (
            <h3>
              {String(sections.indexOf(s) + 1).padStart(2, '0')}  {s.title}
              {s.empty ? ' · 미작성' : ''}
            </h3>
          ) : i === 0 && p === 0 ? (
            <h2>{s.title}</h2>
          ) : (
            <h3>{s.title}</h3>
          )}
          {s.empty ? <p className="dc-muted">아직 저장한 내용이 없어요.</p> : <Blocks blocks={s.blocks} />}
        </section>
      ))}
      <span className="dc-sheet__fill" />
      <hr />
      <span className="dc-sheet__no">{p + 1}</span>
    </article>
  ))
}
