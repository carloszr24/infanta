import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/montserrat'
import '@fontsource-variable/montserrat/wght-italic.css'
import '@fontsource-variable/eb-garamond'
import App from './App'
import './index.css'

// Las etiquetas estáticas del <head> son para quien no ejecuta JavaScript.
// React 19 añade las suyas y no sustituye las que ya hay: se quitan antes.
document.head.querySelectorAll('[data-static-head]').forEach((node) => node.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
