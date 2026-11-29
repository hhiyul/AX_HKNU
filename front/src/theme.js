// 화면 테마: 'light' | 'dark' | 'system'(기기 설정을 따름)
// 계정(백엔드 /profile theme)에 저장하고, 첫 화면이 깜빡이지 않게 이 브라우저에도 기억한다.
const KEY = 'ax.theme'
const media = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null
let current = 'system'

function resolve(pref) {
  return pref === 'system' ? (media?.matches ? 'dark' : 'light') : pref
}

export function applyTheme(pref = 'system') {
  current = ['light', 'dark', 'system'].includes(pref) ? pref : 'system'
  document.documentElement.dataset.theme = resolve(current)
  try { localStorage.setItem(KEY, current) } catch { /* 저장 불가면 무시 */ }
}

export function savedTheme() {
  try { return localStorage.getItem(KEY) || 'system' } catch { return 'system' }
}

// 기기 설정이 바뀌면 'system'일 때만 따라간다.
media?.addEventListener?.('change', () => { if (current === 'system') applyTheme('system') })
