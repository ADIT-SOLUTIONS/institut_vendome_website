import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { MARQUES, logoSrc } from '../../data/marques'

// Le bandeau avance d'un logo à la fois. La liste est affichée deux fois : arrivé au bout
// de la première, il revient sans transition au début, ce qui ne se voit pas.
const STEP_MS = 2600

// Toujours un nombre entier de logos à l'écran (jamais un logo coupé au bord) :
// on prend le plus de cases d'au moins MIN_CELL px qui tiennent dans la largeur,
// entre MIN_VISIBLE et MAX_VISIBLE, et on partage la largeur entre elles.
const MIN_CELL = 170
const MIN_VISIBLE = 2
const MAX_VISIBLE = 6

export default function BrandStrip() {
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const [cell, setCell] = useState<number | null>(null)
  const stripRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = stripRef.current
    if (!el) return
    const measure = () => {
      const width = el.clientWidth
      const visible = Math.min(MAX_VISIBLE, Math.max(MIN_VISIBLE, Math.floor(width / MIN_CELL)))
      setCell(width / visible)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setAnimate(true)
      setIndex((i) => i + 1)
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [paused])

  const onTransitionEnd = () => {
    if (index >= MARQUES.length) {
      setAnimate(false)
      setIndex(0)
    }
  }

  const items = [...MARQUES, ...MARQUES]
  return (
    <section
      ref={stripRef}
      className="brand-strip"
      aria-label="Marques distribuées"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ul
        className={`brand-strip-row${animate ? '' : ' no-anim'}`}
        style={{ '--i': index, ...(cell ? { '--cell': `${cell}px` } : {}) } as CSSProperties}
        onTransitionEnd={onTransitionEnd}
      >
        {items.map((m, i) => (
          <li key={i} aria-hidden={i >= MARQUES.length}>
            <img
              src={logoSrc(m)}
              width={m.width}
              height={m.height}
              loading="lazy"
              alt={i < MARQUES.length ? m.name : ''}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
