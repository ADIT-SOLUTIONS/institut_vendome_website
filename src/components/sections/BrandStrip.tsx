import { useEffect, useState, type CSSProperties } from 'react'
import { MARQUES } from '../../data/marques'

// Le bandeau avance d'un logo à la fois. La liste est affichée deux fois : arrivé au bout
// de la première, il revient sans transition au début, ce qui ne se voit pas.
const STEP_MS = 2600

export default function BrandStrip() {
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)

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
      className="brand-strip"
      aria-label="Marques distribuées"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ul
        className={`brand-strip-row${animate ? '' : ' no-anim'}`}
        style={{ '--i': index } as CSSProperties}
        onTransitionEnd={onTransitionEnd}
      >
        {items.map((m, i) => (
          <li key={i} aria-hidden={i >= MARQUES.length}>
            <img
              src={`/images/marques/${m.logo}.webp`}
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
