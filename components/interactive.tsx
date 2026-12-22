'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: React.ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || prefersReducedMotion()) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn('magnetic inline-flex', className)}
    >
      {children}
    </span>
  )
}

export function Spotlight({
  children,
  className,
  tilt = false,
}: {
  children: React.ReactNode
  className?: string
  tilt?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    el.style.setProperty('--o', '1')
    if (tilt && e.pointerType === 'mouse' && !prefersReducedMotion()) {
      el.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 7}deg)`
    }
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--o', '0')
    el.style.transform = ''
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn('spotlight', className)}
    >
      {children}
    </div>
  )
}

export function PointerParallax({
  children,
  depth = 20,
  className,
}: {
  children: React.ReactNode
  depth?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        el.style.transform = `translate3d(${nx * depth}px, ${ny * depth}px, 0)`
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [depth])

  return (
    <div ref={ref} className={cn('parallax-layer', className)}>
      {children}
    </div>
  )
}

export function GlowName({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || !window.matchMedia('(pointer: fine)').matches) return
    const letters = Array.from(root.querySelectorAll<HTMLElement>('.glow-letter'))
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        for (const letter of letters) {
          const rect = letter.getBoundingClientRect()
          const dist = Math.hypot(
            e.clientX - (rect.left + rect.width / 2),
            e.clientY - (rect.top + rect.height / 2),
          )
          letter.style.setProperty('--p', Math.max(0, 1 - dist / 240).toFixed(3))
        }
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  let index = 0
  return (
    <span ref={ref} aria-hidden="true" className={className}>
      {text.split(' ').map((word, w) => (
        <span key={word + w} className="inline-block whitespace-nowrap">
          {word.split('').map((char) => {
            const i = index++
            return (
              <span
                key={i}
                className="letter-in"
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className="glow-letter">{char}</span>
              </span>
            )
          })}
          {w < text.split(' ').length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </span>
  )
}
