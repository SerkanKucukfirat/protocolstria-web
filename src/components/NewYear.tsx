// Temporary New Year dress of the site: a hat on the round mark, snow on the wordmark, a small Santa next to it, light snowfall.
// It switches itself off at END. To remove it for good: delete this file and newyear.css, and the two
// places in Layout.tsx that use it.
import { useEffect, useRef, useState } from 'react'
import '../newyear.css'

const END = Date.parse('2027-01-04T00:00:00+03:00')

// Decided in the browser, after the first render: the prerendered pages never contain it.
function useNewYear() {
  const [on, setOn] = useState(false)
  useEffect(() => setOn(Date.now() < END), [])
  return on
}

// Tops of the wordmark's letters (picture 604 × 51) that carry snow: [from, to, y]
const TOPS = [
  [3, 33, 4], [49, 78, 4], [99, 125, 3], [143, 171, 4], [189, 216, 3], [242, 266, 3], [284, 310, 3], [325, 334, 4],
  [380, 411, 2], [424, 463, 2], [479, 512, 2], [528, 541, 2], [566, 584, 2],
]
function cap([a, b, y]: number[], i: number) {
  const l = a - 5, r = b + 5, w = r - l, h = 11 + (i % 3) * 2, lean = i % 2 ? 0.38 : 0.6
  // a low heap, leaning left or right, whose lower edge hangs over the letter in one soft drip
  return (
    `M${l} ${y + 2}C${l + 1} ${y - h * 0.55} ${l + w * (lean - 0.22)} ${y - h} ${l + w * lean} ${y - h}` +
    `S${r - 1} ${y - h * 0.5} ${r} ${y + 2}C${r} ${y + 7} ${r - w * 0.2} ${y + 7} ${r - w * 0.28} ${y + 5}` +
    `C${l + w * 0.62} ${y + 13} ${l + w * 0.42} ${y + 13} ${l + w * 0.36} ${y + 6}C${l + w * 0.2} ${y + 8} ${l} ${y + 7} ${l} ${y + 2}Z`
  )
}

export function LogoNewYear() {
  if (!useNewYear()) return null
  return (
    <>
      <svg className="ny-logo" viewBox="0 0 604 51" aria-hidden>
        <defs>
          <linearGradient id="ny-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.4" stopColor="#fff" />
            <stop offset="1" stopColor="#7dbdf0" />
          </linearGradient>
        </defs>
        {TOPS.map((t, i) => (
          <path key={i} className="ny-cap" d={cap(t, i)} style={{ animationDelay: `${0.5 + i * 0.09}s` }} />
        ))}
      </svg>
      {/* the hat sits on the round tree mark, drawn in its 44 × 44 box */}
      <svg className="ny-hatbox" viewBox="0 0 44 44" aria-hidden>
        <defs>
          <linearGradient id="ny-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff4b3e" />
            <stop offset="1" stopColor="#b3121a" />
          </linearGradient>
        </defs>
        <g className="ny-hat">
          <path d="M-14 6C-10 -50 14 -92 54 -92C88 -92 112 -66 116 -34C100 -50 88 -50 80 -44C88 -28 90 -10 88 6Z" fill="url(#ny-red)" />
          <path d="M80 -44C70 -52 62 -54 54 -53" fill="none" stroke="#8d0d14" strokeWidth="5" strokeLinecap="round" />
          <rect x="-24" y="-7" width="122" height="29" rx="14.5" fill="#fff" />
          <path d="M-12 16Q38 24 86 16" fill="none" stroke="#a9d6f7" strokeWidth="6" strokeLinecap="round" />
          <circle cx="117" cy="-26" r="17" fill="#fff" />
          <path d="M106 -17Q116 -8 128 -17" fill="none" stroke="#a9d6f7" strokeWidth="5" strokeLinecap="round" />
        </g>
      </svg>
      <Santa />
    </>
  )
}

function Santa() {
  return (
    <svg className="ny-santa" viewBox="0 0 72 84" aria-hidden>
      <ellipse className="ny-shadow" cx="36" cy="80.5" rx="17" ry="2.6" fill="#9fd8ff" opacity="0.28" />
      <g className="ny-body">
        {/* boots and legs */}
        <path d="M26 66h9v9h-9zM37 66h9v9h-9z" fill="#b3121a" />
        <path d="M23 74.500q0-3.5 4-3.500h8v8.500H25q-2 0-2-2zM49 74.500q0-3.5-4-3.500h-8v8.500h10q2 0 2-2z" fill="#23262f" />
        {/* resting arm */}
        <path d="M21 47q-7 5-7 13" fill="none" stroke="#c91a20" strokeWidth="8" strokeLinecap="round" />
        <circle cx="14" cy="62" r="4.6" fill="#2f9e5b" />
        {/* waving arm */}
        <g className="ny-arm">
          <path d="M51 48q8-3 10-12" fill="none" stroke="#c91a20" strokeWidth="8" strokeLinecap="round" />
          <path d="M57.5 35.500l7.5 1.7" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="62.5" cy="29.5" r="4.8" fill="#2f9e5b" />
        </g>
        {/* coat */}
        <path d="M36 40c13 0 18 9 18 18 0 7-4 12-18 12s-18-5-18-12c0-9 5-18 18-18z" fill="#e3262b" />
        <path d="M18.3 60.500q17.7 5 35.4 0" fill="none" stroke="#23262f" strokeWidth="5" />
        <rect x="32" y="59.3" width="8" height="6.6" rx="1.5" fill="none" stroke="#ffcf4d" strokeWidth="2" />
        <path d="M21 68.500q15 5 30 0" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
        {/* head */}
        <circle cx="36" cy="31" r="13.5" fill="#ffd3b5" />
        <path d="M21.5 31c0 14 6 22 14.5 22s14.5-8 14.5-22c-3 4-6 5-9 4.3-2-1.3-3.5-1.3-5.5-.3-2-1-3.5-1-5.5.3-3 .700-6-.300-9-4.300z" fill="#fff" />
        <path d="M27 38.500q5 1 9-2.5 4 3.5 9 2.5" fill="none" stroke="#c4dff2" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M33.5 41q2.5 2.5 5 0" fill="none" stroke="#c2453f" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="30.5" cy="29" r="1.7" fill="#23262f" />
        <circle cx="41.5" cy="29" r="1.7" fill="#23262f" />
        <circle cx="26.5" cy="32.5" r="2.3" fill="#ff9d8a" opacity="0.8" />
        <circle cx="45.5" cy="32.5" r="2.3" fill="#ff9d8a" opacity="0.8" />
        <circle cx="36" cy="32.5" r="2.5" fill="#f59a80" />
        {/* hat */}
        <path d="M22 22C23 9 31 3 39 4c9 1 14 8 14.5 16-3-4-6-5-8.5-4 2 2 4.5 4 5 6z" fill="#e3262b" />
        <rect x="19.5" y="19" width="33" height="7.5" rx="3.75" fill="#fff" />
        <circle cx="54" cy="21.5" r="4" fill="#fff" />
      </g>
    </svg>
  )
}

// Light snow over the page; it never catches clicks and rests while the tab is hidden.
export function Snowfall() {
  const on = useNewYear()
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!on || !c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const g = c.getContext('2d')
    if (!g) return
    let w = 0, h = 0, id = 0, last = 0
    const size = () => {
      const k = Math.min(window.devicePixelRatio, 2)
      w = c.clientWidth
      h = c.clientHeight
      c.width = w * k
      c.height = h * k
      g.setTransform(k, 0, 0, k, 0, 0)
      g.fillStyle = '#eaf6ff'
    }
    size()
    const flakes = Array.from({ length: w < 760 ? 26 : 60 }, () => {
      const z = Math.random()
      return { x: Math.random() * w, y: Math.random() * h, r: 0.9 + z * 2, v: 16 + z * 34, s: Math.random() * 6.28, o: 0.25 + z * 0.5 }
    })
    const draw = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t
      g.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += f.v * dt
        f.x += Math.sin(t / 1700 + f.s) * 12 * dt
        if (f.y > h + 5) {
          f.y = -5
          f.x = Math.random() * w
        }
        g.globalAlpha = f.o
        g.beginPath()
        g.arc(f.x, f.y, f.r, 0, 6.283)
        g.fill()
      }
      id = requestAnimationFrame(draw)
    }
    id = requestAnimationFrame(draw)
    window.addEventListener('resize', size)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('resize', size)
    }
  }, [on])
  return on ? <canvas className="ny-fall" ref={ref} aria-hidden /> : null
}
