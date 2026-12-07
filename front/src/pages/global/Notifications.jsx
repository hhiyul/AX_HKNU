// 알림함 (Figma 수정본 'GL / NOTIFICATIONS ALL · UNREAD'). 보던 화면 위에 오른쪽 520 패널로 뜬다.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { go } from '../../lib/router.js'
import { alive, patch, selectProject, update, useCurrent, useStore } from '../../data/store.js'
import { matchRoute } from '../../routes.jsx'
import { toast } from '../../ui/overlay.jsx'
import { Behind, useCloseTo } from './behind.jsx'
import { useTopDialog } from './dialog.js'
import './global.css'

// '방금 전' · '오늘' · '어제' · '12월 3일'
function when(iso) {
  if (!iso) return ''
  const t = new Date(iso)
  const diff = Date.now() - t.getTime()
  if (diff < 10 * 60000) return '방금 전'
  const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((day(new Date()) - day(t)) / 86400000)
  if (days <= 0) return '오늘'
  if (days === 1) return '어제'
  return `${t.getMonth() + 1}월 ${t.getDate()}일`
}

const FILTERS = [
  { key: 'all', label: '전체' },
  { key: 'unread', label: '안 읽음' },
]

export default function NotificationsScreen({ query }) {
  const all = useStore((s) => alive(s.notifications).slice().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')))
  const projects = useStore((s) => alive(s.projects))
  const { project } = useCurrent()
  const [filter, setFilter] = useState(query?.filter === 'unread' ? 'unread' : 'all')
  const close = useCloseTo()
  const ref = useRef(null)
  const trap = useTopDialog(ref, close)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  const unread = all.filter((n) => !n.read)
  const list = filter === 'unread' ? unread : all

  const open = (n) => {
    if (!n.read) patch('notifications', n.id, { read: true })
    if (!n.link) return
    // 프로젝트가 필요한 화면인데 고른 프로젝트가 없으면 첫 프로젝트로 연다
    const hit = matchRoute(n.link.split('?')[0])
    if (hit?.route.project && !project && projects[0]) selectProject(projects[0].id)
    go(n.link)
  }

  const readAll = () => {
    if (!unread.length) return
    update((d) => {
      d.notifications = (d.notifications || []).map((n) => (n.read ? n : { ...n, read: true }))
    })
    toast('모든 알림을 읽음으로 표시했어요.')
  }

  return (
    <>
      <Behind nav="notifications" />
      {createPortal(
        <>
          <div className="hf-drawer-dim" onClick={close} />
          <aside
            ref={ref}
            className="hf-drawer gl-noti-drawer"
            style={{ width: 'min(520px, 100vw)' }}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gl-noti-title"
            onKeyDown={trap}
          >
            <div className="gl-noti-drawer__head">
              <h2 id="gl-noti-title" className="gl-noti-drawer__title">
                알림함
              </h2>
              {unread.length > 0 && (
                <span className="gl-count" aria-label={`안 읽은 알림 ${unread.length}개`}>
                  {unread.length}
                </span>
              )}
              <button type="button" className="hf-icon-btn gl-close" aria-label="닫기" onClick={close}>
                <X size={20} aria-hidden />
              </button>
            </div>
            <div className="gl-filters">
              <div role="tablist" aria-label="알림 보기" style={{ display: 'flex', gap: 8 }}>
                {FILTERS.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    className="gl-filter"
                    aria-selected={filter === f.key}
                    onClick={() => setFilter(f.key)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <span className="gl-filters__spacer" />
              <button type="button" className="gl-filter gl-readall" disabled={!unread.length} onClick={readAll}>
                모두 읽음
              </button>
            </div>
            <div className="gl-divider" />
            {list.length ? (
              <ul className="gl-noti-list">
                {list.map((n) => (
                  <li key={n.id}>
                    <button type="button" className={`gl-noti-item ${n.read ? '' : 'gl-noti-item--unread'}`} onClick={() => open(n)}>
                      <span className="gl-noti-item__head">
                        {!n.read && <span className="gl-noti-item__dot" aria-label="안 읽음" />}
                        <span className="gl-noti-item__title">{n.title}</span>
                      </span>
                      {n.body && <span className="gl-noti-item__body">{n.body}</span>}
                      <span className="gl-noti-item__time">{when(n.createdAt)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="gl-noti-empty">{filter === 'unread' ? '안 읽은 알림이 없어요.' : '아직 받은 알림이 없어요.'}</p>
            )}
          </aside>
        </>,
        document.body,
      )}
    </>
  )
}
