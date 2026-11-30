// Derleme sırasında her sayfanın HTML'ini üretir (scripts/prerender.mjs kullanır).
// Böylece yazılar JavaScript'i beklemeden ilk anda görünür; tarayıcıda React aynı ağacı devralır.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes, BASENAME } from './App'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} basename={BASENAME}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}
