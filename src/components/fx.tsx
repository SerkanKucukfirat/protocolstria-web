import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useLocation } from 'react-router-dom'
import { reduced } from './motion'

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)').matches

// Özel imleç: küçük nokta ve onu gecikmeli izleyen halka; [data-cursor] üzerinde etiketle büyür.
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const { pathname } = useLocation()
  useEffect(() => setLabel(''), [pathname])
  useEffect(() => {
    if (!finePointer() || reduced()) return
    document.documentElement.classList.add('has-cursor')
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }
    const ringPos = { ...pos }
    const move = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button')
      const l = t?.dataset.cursor ?? ''
      setLabel(prev => (prev === l ? prev : l))
      ring.current?.classList.toggle('hover', !!t)
    }
    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16
      ringPos.y += (pos.y - ringPos.y) * 0.16
      if (ring.current) ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`
    }
    window.addEventListener('pointermove', move, { passive: true })
    gsap.ticker.add(tick)
    return () => {
      window.removeEventListener('pointermove', move)
      gsap.ticker.remove(tick)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])
  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden>
        <span className={label ? 'on' : ''}>{label}</span>
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden />
    </>
  )
}

// Butonlar imlece doğru hafifçe çekilir
export function useMagnetic() {
  useEffect(() => {
    if (!finePointer() || reduced()) return
    let current: HTMLElement | null = null
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.btn')
      if (current && current !== el) {
        gsap.to(current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
        current = null
      }
      if (!el) return
      current = el
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left - r.width / 2) * 0.28
      const y = (e.clientY - r.top - r.height / 2) * 0.4
      gsap.to(el, { x, y, duration: 0.4, ease: 'power3.out' })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
}

export function Grain() {
  return <div className="grain" aria-hidden />
}
