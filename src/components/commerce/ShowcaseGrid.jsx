import { useEffect, useRef } from 'react'
import { Reveal } from '../Reveal.jsx'
import { ProductCard } from './ProductCard.jsx'

const MAX_TILT = 4.5 // degrees — deliberately restrained

/**
 * One card in the 3D "Our Collection" showcase. Cursor tilt is applied with
 * CSS custom properties (no React re-renders) and only for fine pointers
 * without reduced-motion; touch devices keep the static dimensional card.
 */
export function ShowcaseCard({ product, index = 0 }) {
  const tiltRef = useRef(null)

  useEffect(() => {
    const el = tiltRef.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const canTilt = (event) => event.pointerType === 'mouse' && !reduce.matches

    const onMove = (event) => {
      if (!canTilt(event)) return
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--ry', `${(px * MAX_TILT * 2).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-py * MAX_TILT * 2).toFixed(2)}deg`)
      el.classList.add('is-tilting')
    }
    const onLeave = () => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      el.classList.remove('is-tilting')
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointercancel', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointercancel', onLeave)
    }
  }, [])

  return (
    <Reveal delay={index * 70} className="showcase-scene">
      <div ref={tiltRef} className="showcase-tilt">
        <ProductCard product={product} variant="showcase" priority={index < 4} />
      </div>
    </Reveal>
  )
}

/** Staggered 3D grid used only by the home page "Our Collection" section. */
export function ShowcaseGrid({ products, className = '' }) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${className}`}>
      {products.map((product, index) => (
        <ShowcaseCard key={product.id} product={product} index={index} />
      ))}
    </div>
  )
}
