'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type Fly = {
  x: number
  y: number
  vx: number
  vy: number
  phase: number
  speed: number
  size: number
  tint: number
  near: number
}

type Ripple = { x: number; y: number; r: number; life: number }

// Canvas cannot read the oklch theme tokens, so these mirror --primary and --accent-glow.
const TINTS = ['255, 196, 102', '255, 128, 104']
const CURSOR_RADIUS = 170

function makeSprite(rgb: string) {
  const size = 64
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size
  const g = sprite.getContext('2d')
  if (!g) return sprite
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255, 248, 230, 1)')
  grad.addColorStop(0.12, `rgba(${rgb}, 0.95)`)
  grad.addColorStop(0.4, `rgba(${rgb}, 0.22)`)
  grad.addColorStop(1, `rgba(${rgb}, 0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return sprite
}

export function Fireflies({
  className,
  density = 1,
}: {
  className?: string
  density?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sprites = TINTS.map(makeSprite)
    const pointer = { x: -9999, y: -9999, active: false }
    const ripples: Ripple[] = []
    let flies: Fly[] = []
    let width = 0
    let height = 0
    let frame = 0
    let running = false

    const seed = () => {
      const count = Math.round(Math.min(110, (width * height) / 12000) * density)
      flies = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        phase: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.7,
        size: 6 + Math.random() * 14,
        tint: Math.random() < 0.6 ? 0 : 1,
        near: 0,
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      for (const f of flies) {
        if (!reduceMotion) {
          const heading = Math.sin(f.phase + t * 0.0004 * f.speed) * Math.PI + f.phase
          f.vx += Math.cos(heading) * 0.018 * f.speed
          f.vy += Math.sin(heading) * 0.018 * f.speed - 0.003

          f.near = 0
          if (pointer.active) {
            const dx = f.x - pointer.x
            const dy = f.y - pointer.y
            const dist = Math.hypot(dx, dy) || 1
            if (dist < CURSOR_RADIUS) {
              f.near = 1 - dist / CURSOR_RADIUS
              const nx = dx / dist
              const ny = dy / dist
              f.vx += (nx * 0.3 - ny * 0.28) * f.near
              f.vy += (ny * 0.3 + nx * 0.28) * f.near
            }
          }

          for (const r of ripples) {
            const rx = f.x - r.x
            const ry = f.y - r.y
            const rd = Math.hypot(rx, ry) || 1
            if (Math.abs(rd - r.r) < 28) {
              f.vx += (rx / rd) * 1.1 * r.life
              f.vy += (ry / rd) * 1.1 * r.life
            }
          }

          f.vx *= 0.955
          f.vy *= 0.955
          f.x += f.vx
          f.y += f.vy
          if (f.x < -20) f.x = width + 20
          if (f.x > width + 20) f.x = -20
          if (f.y < -20) f.y = height + 20
          if (f.y > height + 20) f.y = -20
        }

        const flicker = reduceMotion
          ? 0.7
          : 0.4 + 0.6 * Math.abs(Math.sin(f.phase + t * 0.0013 * f.speed))
        const size = f.size * (1 + f.near * 1.3)
        ctx.globalAlpha = Math.min(1, flicker + f.near * 0.8)
        ctx.drawImage(sprites[f.tint], f.x - size / 2, f.y - size / 2, size, size)
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.r += 5.5
        r.life -= 0.016
        if (r.life <= 0) {
          ripples.splice(i, 1)
          continue
        }
        ctx.globalAlpha = r.life * 0.55
        ctx.strokeStyle = `rgba(${TINTS[0]}, 1)`
        ctx.lineWidth = 1.25
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2)
        ctx.stroke()
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    const loop = (t: number) => {
      draw(t)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduceMotion) return
      running = true
      frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (reduceMotion) draw(0)
    }

    const localPoint = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height }
    }
    const onMove = (e: PointerEvent) => {
      const p = localPoint(e)
      pointer.x = p.x
      pointer.y = p.y
      pointer.active = p.inside
    }
    const onDown = (e: PointerEvent) => {
      const p = localPoint(e)
      if (p.inside && !reduceMotion) ripples.push({ x: p.x, y: p.y, r: 0, life: 1 })
    }
    const onLeave = () => {
      pointer.active = false
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start()
      else stop()
    })
    visibility.observe(canvas)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      stop()
      resizeObserver.disconnect()
      visibility.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [density])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 size-full', className)}
    />
  )
}
