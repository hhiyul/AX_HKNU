import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/app.css'
import App from './App.jsx'
import { SessionProvider } from './session.jsx'
import { applyTheme, savedTheme } from './theme.js'

applyTheme(savedTheme())
import { WorkspaceProvider } from './workspace.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SessionProvider>
      <WorkspaceProvider>
        <App />
      </WorkspaceProvider>
    </SessionProvider>
  </StrictMode>,
)
