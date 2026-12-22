'use client'

import { useEffect, useRef, useState } from 'react'

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false)
  const glowRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setEnabled(window.matchMedia('(pointer: fine)').matches)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const glow = glowRef.current
    const dot = dotRef.current
    const ring = ringRef.current
    if (!glow || !dot || !ring) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let ringX = x
    let ringY = y
    let frame = 0

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      const target = e.target instanceof Element ? e.target.closest('a, button') : null
      ring.dataset.hover = target ? 'true' : 'false'
      ring.dataset.visible = 'true'
      dot.dataset.visible = 'true'
    }
    const onDown = () => {
      ring.dataset.down = 'true'
    }
    const onUp = () => {
      ring.dataset.down = 'false'
    }
    const onLeave = () => {
      ring.dataset.visible = 'false'
      dot.dataset.visible = 'false'
    }

    const loop = () => {
      const ease = reduceMotion ? 1 : 0.18
      ringX += (x - ringX) * ease
      ringY += (y - ringY) * ease
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-60 overflow-hidden">
      <div ref={glowRef} className="cursor-glow" />
      <div ref={ringRef} className="cursor-ring" data-visible="false" />
      <div ref={dotRef} className="cursor-dot" data-visible="false" />
    </div>
  )
}
