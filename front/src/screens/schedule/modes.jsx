// 오른쪽 패널 상태별 화면. c = Schedule이 넘기는 값·행동 묶음
import { useState } from 'react'
import { go } from '../../lib/router.js'
import { Button } from '../../components/ui.jsx'
import { dayTitle, dotted, sourceOf, stateOf } from './store.js'
import { Panel, PanelNotice, ReadField, Row, TaskCard, TaskFields } from './panels.jsx'

const fromAi = (t) => !!(t.source_proposal_id || t.source_conversation_id)
const docLink = (t) => (t.source?.doc_id && t.source.doc_status !== 'missing' ? `/docs/manage/${t.source.doc_id}` : null)

function ErrorLine({ c }) {
  return c.actionError ? <p className="field__error">{c.actionError}</p> : null
}

/* SC-01 · SC-01A 고른 날짜의 할 일 */
export function DayPanel({ c }) {
  const list = c.byDate(c.sel)
  const ai = list.filter(fromAi).length
  return (
    <Panel
      title={dayTitle(c.sel)}
      sub={`할 일 ${list.length}개${ai ? ` · AI 대화에서 등록 ${ai}개` : ''}`}
      actions={
        <Button icon="plus" onClick={c.startAdd}>
          이 날짜에 할 일 추가
        </Button>
      }
    >
      {c.panel.notice && <PanelNotice title={c.panel.notice} />}
      {list.length === 0 && (
        <div className="col g8 sc-empty">
          <p className="t-14sb">등록한 할 일이 없어요.</p>
          <p className="t-13r c-secondary">아래 버튼으로 이 날짜에 할 일을 추가할 수 있어요.</p>
        </div>
      )}
      {list.map((t) => (
        <TaskCard key={t.id} t={t} state={stateOf(t, c.now)} projectName={c.project.name} colors={c.colors} source={sourceOf(t) === '직접 등록' ? null : sourceOf(t)} onClick={() => c.openTask(t)} />
      ))}
    </Panel>
  )
}

const LIST_FILTERS = [
  ['all', '전체'],
  ['overdue', '기한 지남'],
  ['done', '완료'],
]

/* SC-02 할 일 목록 */
export function ListPanel({ c }) {
  const [filter, setFilter] = useState('all')
  const list = c.tasks.filter((t) => (filter === 'done' ? t.done : filter === 'overdue' ? !t.done && t.date < c.now : true))
  return (
    <Panel
      title="할 일 목록"
      actions={
        <Button icon="plus" onClick={c.startAdd}>
          할 일 추가
        </Button>
      }
    >
      <div className="row between">
        <p className="t-13r">선택한 프로젝트 · 전체 상태</p>
        <div className="row g4">
          {LIST_FILTERS.map(([k, l]) => (
            <button key={k} type="button" className="sc-filter" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      {c.panel.notice && <PanelNotice title={c.panel.notice} />}
      {list.length === 0 && <p className="t-14r c-secondary">해당하는 할 일이 없어요.</p>}
      {list.map((t) => (
        <Row key={t.id} title={t.title} lines={[c.project.name, `${dotted(t.date)} · ${stateOf(t, c.now)}`]} onClick={() => c.openTask(t)} />
      ))}
    </Panel>
  )
}

/* SC-03~05 할 일 추가 · SC-07 할 일 수정 */
export function FormPanel({ c }) {
  const { panel } = c
  const editing = panel.mode === 'edit'
  const body = (
    <>
      <TaskFields form={panel.form} set={c.setField} errors={panel.errors} projectName={c.project.name} editing={editing} />
      <ErrorLine c={c} />
    </>
  )
  if (editing) {
    return (
      <Panel
        title="할 일을 수정해요."
        actions={
          <>
            <Button size="sm" disabled={c.busy} onClick={c.submit}>
              {c.busy ? '저장 중…' : '변경 내용 저장'}
            </Button>
            <Button variant="text" size="sm" onClick={c.cancelForm}>
              취소
            </Button>
          </>
        }
      >
        {body}
      </Panel>
    )
  }
  return (
    <Panel
      title={panel.form.date ? dayTitle(panel.form.date) : '날짜를 골라 주세요.'}
      sub={panel.form.date ? `할 일 ${c.byDate(panel.form.date).length}개` : null}
      align="fill"
      actions={
        <>
          <Button variant="secondary" onClick={c.cancelForm}>
            취소
          </Button>
          <Button disabled={c.busy} onClick={c.submit}>
            {c.busy ? '저장 중…' : '할 일 저장'}
          </Button>
        </>
      }
    >
      {body}
    </Panel>
  )
}

/* SC-06 · SC-14 할 일 보기 · SC-06D 문서에서 등록한 할 일 */
export function ViewPanel({ c }) {
  const t = c.panel.task
  const link = docLink(t)
  return (
    <Panel
      title={t.title}
      align="grid"
      actions={
        <>
          <Button disabled={c.busy} onClick={() => c.toggleDone(t)}>
            {t.done ? '진행 전으로 되돌리기' : '완료로 표시'}
          </Button>
          <Button variant="secondary" onClick={() => c.startEdit(t)}>
            할 일 수정
          </Button>
          <Button variant="text" onClick={() => c.setPanel({ mode: 'confirm', task: t })}>
            할 일 삭제
          </Button>
          <Button variant="text" onClick={c.backToList}>
            목록으로
          </Button>
        </>
      }
    >
      {c.panel.notice && <PanelNotice title={c.panel.notice} />}
      <ReadField label="날짜" value={dotted(t.date)} />
      <ReadField label="소속" value={c.project.name} />
      <ReadField label="출처" value={sourceOf(t)}>
        {link && (
          <button type="button" className="sc-link" onClick={() => go(link)}>
            원본 문서로 이동
          </button>
        )}
      </ReadField>
      <ReadField label="상태" value={stateOf(t, c.now)} />
      {t.repeat && t.repeat !== 'none' && <ReadField label="반복" value={t.repeat === 'weekly' ? '매주' : '매월'} />}
      {t.note && <ReadField label="메모" value={t.note} />}
      <ErrorLine c={c} />
    </Panel>
  )
}

/* SC-08 삭제 확인 */
export function ConfirmPanel({ c }) {
  const t = c.panel.task
  return (
    <Panel
      title="이 할 일을 삭제할까요?"
      actions={
        <>
          <Button size="sm" disabled={c.busy} onClick={() => c.remove(t)}>
            {c.busy ? '삭제 중…' : '할 일 삭제'}
          </Button>
          <Button variant="text" size="sm" onClick={() => c.openTask(t)}>
            취소
          </Button>
        </>
      }
    >
      <PanelNotice title={t.title}>삭제한 일정에서 다시 확인하거나 복원할 수 있어요.</PanelNotice>
      <ErrorLine c={c} />
    </Panel>
  )
}

/* SC-10 완료 · SC-13 복원 결과 */
export function ResultPanel({ c }) {
  const t = c.panel.task
  const done = c.panel.mode === 'done'
  return (
    <Panel
      title={done ? '할 일을 완료했어요.' : '일정을 복원했어요.'}
      actions={
        <Button size="sm" onClick={c.backToList}>
          목록으로
        </Button>
      }
    >
      <PanelNotice title={`${t.title} · ${stateOf(t, c.now)}`}>{done ? '연결된 문서의 작성 상태는 바뀌지 않아요.' : `${dotted(t.date)} 일정으로 다시 보여요.`}</PanelNotice>
      <Row title={t.title} lines={[c.project.name, dotted(t.date)]} action={done ? '완료' : '열기'} onClick={() => c.openTask(t)} />
    </Panel>
  )
}

/* SC-11 날짜 미정 */
export function UndatedPanel({ c }) {
  const [picked, setPicked] = useState(null)
  const withDoc = c.undated.find((u) => u.id === picked && u.doc_id) || c.undated.find((u) => u.doc_id)
  return (
    <Panel
      title="날짜를 정하지 않은 할 일이에요."
      actions={
        <>
          <Button variant="secondary" size="sm" onClick={c.closeScope}>
            목록으로
          </Button>
          <Button variant="secondary" size="sm" disabled={!withDoc} onClick={() => go(`/docs/manage/${withDoc.doc_id}`)}>
            연결된 문서
          </Button>
        </>
      }
    >
      <PanelNotice title="문서에서 가져온 실행할 일">문서 검토 후 일괄 등록한 할 일은 날짜가 없어도 보관할 수 있어요. 직접 수정해 저장할 때 날짜를 정해 주세요.</PanelNotice>
      {c.undated.length === 0 && <p className="t-14r c-secondary">날짜를 정하지 않은 할 일이 없어요.</p>}
      {c.undated.map((u) => (
        <Row
          key={u.id}
          title={u.title}
          lines={[u.doc_title || c.project.name, '날짜 미정']}
          onClick={() => {
            setPicked(u.id)
            c.openUndated(u)
          }}
        />
      ))}
    </Panel>
  )
}

/* SC-12 브랜드 공통 */
export function BrandPanel({ c }) {
  const { brandTasks } = c
  return (
    <Panel
      title="브랜드 전체에서 할 일을 모았어요."
      actions={
        <>
          <Button variant="secondary" size="sm" onClick={c.closeScope}>
            프로젝트 일정
          </Button>
          <Button variant="secondary" size="sm" onClick={() => go('/workspace')}>
            워크스페이스 홈
          </Button>
        </>
      }
    >
      <p className="t-13r">브랜드 공통 · 보기 범위를 바꿔도 기존 할 일의 소속은 바뀌지 않아요.</p>
      {brandTasks.loading && !brandTasks.data && <p className="t-14r c-secondary">불러오는 중이에요…</p>}
      {brandTasks.error && <p className="field__error">{brandTasks.error.message}</p>}
      {brandTasks.data?.length === 0 && <p className="t-14r c-secondary">브랜드에 등록한 할 일이 없어요.</p>}
      {(brandTasks.data || []).map((t) => (
        <Row key={t.id} title={t.title} lines={[t.projectName, dotted(t.date)]} onClick={() => c.openBrandTask(t)} />
      ))}
    </Panel>
  )
}

/* SC-09 삭제한 일정 */
export function DeletedPanel({ c }) {
  const picked = c.deleted.find((t) => t.id === c.picked) || null
  return (
    <Panel
      title="삭제한 일정"
      actions={
        <>
          <Button size="sm" disabled={!picked || c.busy} onClick={() => c.restore(picked)}>
            {c.busy ? '복원 중…' : '일정 복원'}
          </Button>
          <Button variant="secondary" size="sm" onClick={c.closeScope}>
            일정으로 돌아가기
          </Button>
        </>
      }
    >
      {c.deleted.length === 0 && <p className="t-14r c-secondary">삭제한 일정이 없어요.</p>}
      {c.deleted.map((t) => (
        <Row
          key={t.id}
          title={t.title}
          lines={[c.project.name, dotted(t.date)]}
          action={picked?.id === t.id ? '선택됨' : '열기'}
          selected={picked?.id === t.id}
          onClick={() => c.setPicked(t.id)}
        />
      ))}
      <ErrorLine c={c} />
    </Panel>
  )
}
