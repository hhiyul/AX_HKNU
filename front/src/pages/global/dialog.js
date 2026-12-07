// 설정 창 · 알림함 공통: Esc로 닫기(가장 위 창일 때만), Tab 키가 창 밖으로 나가지 않게.
import { useEffect } from 'react'

const FOCUSABLE = 'button:not(:disabled), [href], input:not(:disabled), select, textarea, [tabindex]:not([tabindex="-1"])'

export function useTopDialog(ref, onClose) {
  useEffect(() => {
    const h = (e) => {
      if (e.key !== 'Escape') return
      const modals = document.querySelectorAll('[aria-modal="true"]')
      if (modals[modals.length - 1] === ref.current) onClose()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [ref, onClose])

  return (e) => {
    if (e.key !== 'Tab' || !ref.current?.contains(e.target)) return
    const list = [...ref.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
    if (!list.length) return
    const first = list[0]
    const last = list[list.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}
