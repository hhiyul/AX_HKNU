// 화면 위에 뜨는 것: 안내 메시지(toast), 확인 창(confirmDialog), 모달·옆 패널.
//   toast('복사했어요.')                         → 아래 가운데 3초
//   toast('삭제했어요.', { action: '되돌리기', onAction })
//   const ok = await confirmDialog({ title, body, confirm: '삭제', danger: true })
//   <Modal open title="..." onClose={...} actions={<>...</>}>...</Modal>
//   <Drawer open onClose={...}>...</Drawer>
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { CircleAlert, Check, X } from 'lucide-react'
import { Button } from './kit.jsx'

let toasts = []
let confirmReq = null
const subs = new Set()
const emit = () => subs.forEach((f) => f())
const sub = (f) => (subs.add(f), () => subs.delete(f))
let snap = { toasts, confirmReq }
const get = () => snap
const set = () => {
  snap = { toasts, confirmReq }
  emit()
}

export function toast(text, opts = {}) {
  const id = Math.random().toString(36).slice(2)
  toasts = [...toasts.slice(-1), { id, text, tone: opts.tone || 'ok', action: opts.action, onAction: opts.onAction }]
  set()
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id)
    set()
  }, opts.duration || 3000)
}

export function confirmDialog(opts) {
  return new Promise((resolve) => {
    confirmReq = { ...opts, resolve }
    set()
  })
}

function closeConfirm(v) {
  confirmReq?.resolve(v)
  confirmReq = null
  set()
}

function useEsc(open, onClose) {
  useEffect(() => {
    if (!open) return
    const h = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
}

export function Modal({ open = true, title, onClose, actions, children, width, className = '', labelledBy }) {
  useEsc(open, onClose)
  const ref = useRef(null)
  useEffect(() => {
    if (open) ref.current?.querySelector('input,textarea,select,button:not(.hf-modal__close)')?.focus()
  }, [open])
  if (!open) return null
  return createPortal(
    <div className="hf-dim" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div
        ref={ref}
        className={`hf-modal ${className}`}
        style={width ? { width: `min(${width}px, 100%)` } : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : typeof title === 'string' ? title : undefined}
      >
        {(title || onClose) && (
          <div className="hf-modal__head">
            <h2 className="hf-modal__title">{title}</h2>
            {onClose && (
              <button type="button" className="hf-icon-btn hf-modal__close" onClick={onClose} aria-label="닫기">
                <X size={20} />
              </button>
            )}
          </div>
        )}
        {children}
        {actions && <div className="hf-modal__actions">{actions}</div>}
      </div>
    </div>,
    document.body,
  )
}

export function Drawer({ open = true, onClose, children, width = 480, label, dim = true }) {
  useEsc(open, onClose)
  if (!open) return null
  return createPortal(
    <>
      {dim && <div className="hf-drawer-dim" onClick={onClose} />}
      <aside className="hf-drawer" style={{ width: `min(${width}px, 100vw)` }} role="dialog" aria-label={label}>
        {children}
      </aside>
    </>,
    document.body,
  )
}

function ConfirmHost({ req }) {
  const [busy] = useState(false)
  if (!req) return null
  return (
    <Modal
      title={req.title}
      onClose={() => closeConfirm(false)}
      width={req.width || 480}
      actions={
        <>
          <Button onClick={() => closeConfirm(false)}>{req.cancel || '취소'}</Button>
          <Button variant={req.danger ? 'danger' : 'primary'} disabled={busy} onClick={() => closeConfirm(true)}>
            {req.confirm || '확인'}
          </Button>
        </>
      }
    >
      {req.body && <p className="t-14p c-secondary">{req.body}</p>}
    </Modal>
  )
}

export function Overlays() {
  const s = useSyncExternalStore(sub, get, get)
  return (
    <>
      {s.toasts.map((t) => (
        <div key={t.id} className="hf-toast" role="status" aria-live="polite">
          {t.tone === 'error' ? <CircleAlert size={20} color="#990000" /> : <Check size={20} />}
          <span>{t.text}</span>
          {t.action && (
            <button type="button" className="hf-toast__action" onClick={t.onAction}>
              {t.action}
            </button>
          )}
        </div>
      ))}
      <ConfirmHost req={s.confirmReq} />
    </>
  )
}
