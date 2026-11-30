import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
// Sayfa derlemede önceden çizildiyse onu devral, değilse (geliştirme sunucusu) baştan çiz.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
