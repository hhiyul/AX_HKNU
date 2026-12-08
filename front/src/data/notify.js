// 알림함 채우기: 할 일·재고·검토 문서에서 알림을 만든다(설정 > 일반의 알림 스위치를 따른다).
// 알림은 notifications 모음에 auto: true로 남고, 읽음 표시도 함께 저장된다.
// 조건이 풀린(끝낸 할 일, 채운 재고) 안 읽은 알림은 지운다. 읽은 알림은 기록으로 남긴다.
import { productStats } from '../pages/products/model.js'
import { getState, now, update } from './store.js'

const live = (xs) => (xs || []).filter((x) => !x.deletedAt)
const localToday = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
// 알림 id는 원본의 서버 id에서 만든다(새로고침 뒤에도 같은 id)(같은 알림이 두 번 생기지 않게). 보조 저장소 키 규칙에 맞춘다.
const key = (x) => x._sid || x.id
const nid = (...parts) => `ntf-${parts.join('-')}`.replace(/[^A-Za-z0-9_:.-]/g, '').slice(0, 80)

function wanted(s) {
  const on = (k) => s.settings?.[k] !== false
  const t = localToday()
  const projects = new Set(live(s.projects).map((p) => p.id))
  const inScope = (x) => !x.projectId || projects.has(x.projectId)
  const out = []
  for (const task of live(s.tasks).filter(inScope)) {
    if (!task.date || task.status === 'done') continue
    if (task.date === t && on('notifySchedule'))
      out.push({ id: nid('today', key(task), task.date), kind: 'schedule', title: '오늘 할 일이 있어요.', body: task.title, link: `/schedule/task/${task.id}` })
    else if (task.date < t && on('notifyOverdue'))
      out.push({ id: nid('over', key(task), task.date), kind: 'schedule', title: '기한이 지난 할 일이 있어요.', body: `${task.title} · ${task.date}`, link: `/schedule/task/${task.id}` })
  }
  if (on('notifyReview')) {
    for (const doc of live(s.docs).filter(inScope)) {
      if (doc.status !== 'review') continue
      out.push({ id: nid('review', key(doc)), kind: 'doc', title: '확인이 필요한 문서가 있어요.', body: doc.title, link: `/docs/${doc.id}/review` })
    }
  }
  for (const product of live(s.products).filter(inScope)) {
    if (product.status !== 'registered') continue
    if (!productStats(product, s.productRecords).low) continue
    out.push({ id: nid('low', key(product)), kind: 'product', title: '재고 보충이 필요한 제품이 있어요.', body: product.name, link: `/products/${product.id}` })
  }
  return out
}

export function refreshNotifications() {
  const s = getState()
  if (!s.session?.signedIn || (s.sync && s.sync.status !== 'ready')) return
  const want = wanted(s)
  const ids = new Set(want.map((n) => n.id))
  const have = new Map((s.notifications || []).map((n) => [n.id, n]))
  const fresh = want.filter((n) => !have.has(n.id))
  const stale = (s.notifications || []).filter((n) => n.auto && !n.read && !n.deletedAt && !ids.has(n.id))
  if (!fresh.length && !stale.length) return
  const at = now()
  const drop = new Set(stale.map((n) => n.id))
  update((d) => {
    d.notifications = [
      ...(d.notifications || []).filter((n) => !drop.has(n.id)),
      ...fresh.map((n) => ({ ...n, auto: true, read: false, createdAt: at, updatedAt: at })),
    ]
  })
}
