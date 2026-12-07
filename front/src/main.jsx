import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/hf.css'
import App from './App.jsx'
import { initTheme } from './lib/theme.js'
import './data/backend.js'
import { boot } from './data/sync.js'

// 첫 그림 전에 테마를 정해 밝은 화면이 번쩍이지 않게 한다.
initTheme()
// 로그인 상태를 확인하고 계정 데이터를 백엔드에서 불러온다 (VITE_DATA_MODE=demo 면 아무것도 하지 않음)
boot()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
