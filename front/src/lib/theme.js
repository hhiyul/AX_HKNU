// 화면 테마: light(밝게) · dark(어둡게) · system(기기 설정 따름).
// 고른 값은 계정(/profile theme)에 저장하고, 첫 화면이 번쩍이지 않게 이 브라우저에도 기억해 둔다.
const KEY = 'ax-theme'
const media = typeof window !== 'undefined' ? window.matchMedia?.('(prefers-color-scheme: dark)') : null
let current = 'system'

const resolve = (theme) => (theme === 'system' ? (media?.matches ? 'dark' : 'light') : theme)
const paint = () => {
  document.documentElement.dataset.theme = resolve(current)
}

export function applyTheme(theme) {
  current = theme === 'light' || theme === 'dark' ? theme : 'system'
  paint()
  try {
    localStorage.setItem(KEY, current)
  } catch {
    /* 저장소를 못 쓰면 이번 방문에만 적용 */
  }
}

export function savedTheme() {
  try {
    return localStorage.getItem(KEY) || 'system'
  } catch {
    return 'system'
  }
}

// 시작할 때 한 번: 기억해 둔 테마를 먼저 칠하고, '기기 설정 따름'이면 기기 설정이 바뀔 때 다시 칠한다.
export function initTheme() {
  current = savedTheme()
  paint()
  media?.addEventListener?.('change', () => current === 'system' && paint())
}
