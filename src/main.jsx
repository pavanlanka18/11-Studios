import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist/wght.css'
import '@fontsource/geist-mono/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './styles/site.css'
import App from './App.jsx'

// Animations run only when this is 'on' (see site.css); follows the OS reduced-motion setting.
document.documentElement.dataset.motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
