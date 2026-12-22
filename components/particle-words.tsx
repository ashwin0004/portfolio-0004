'use client'

import { useEffect, useRef } from 'react'

// Canvas cannot read oklch tokens; these mirror --primary, --accent-glow and --foreground.
const COLORS = ['255, 196, 102', '255, 128, 104', '255, 238, 210']
const REPEL_RADIUS = 90

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  sx: number
  sy: number
  phase: number
  size: number
}

function smoothstep(a: number, b: number, v: number) {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function ParticleWords({
  lines,
  caption,
}: {
  lines: string[]
  caption: string
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const captionRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!section || !canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let groups: Particle[][] = [[], [], []]
    const pointer = { x: -9999, y: -9999 }
    let raf = 0
    let running = false
    let cancelled = false

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas!.clientWidth
      height = canvas!.clientHeight
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = width
      off.height = height
      const o = off.getContext('2d', { willReadFrequently: true })
      if (!o) return

      const longest = Math.max(...lines.map((l) => l.length))
      const fontSize = Math.min(
        (width * 0.9) / (longest * 0.62),
        (height * 0.62) / (lines.length * 1.05),
      )
      const family = getComputedStyle(canvas!).fontFamily
      o.font = `700 ${fontSize}px ${family}`
      o.fillStyle = '#fff'
      o.textAlign = 'center'
      o.textBaseline = 'middle'
      const lineHeight = fontSize * 1.02
      const startY = height * 0.44 - ((lines.length - 1) * lineHeight) / 2
      lines.forEach((line, i) => o.fillText(line, width / 2, startY + i * lineHeight))

      const data = o.getImageData(0, 0, width, height).data
      const gap = width < 640 ? 4 : 5
      const next: Particle[][] = [[], [], []]
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          if (data[(y * width + x) * 4 + 3] < 140) continue
          const angle = Math.random() * Math.PI * 2
          const dist = Math.max(width, height) * (0.35 + Math.random() * 0.6)
          const sx = width / 2 + Math.cos(angle) * dist
          const sy = height / 2 + Math.sin(angle) * dist
          next[Math.random() < 0.62 ? 0 : Math.random() < 0.6 ? 1 : 2].push({
            x: sx,
            y: sy,
            vx: 0,
            vy: 0,
            tx: x,
            ty: y,
            sx,
            sy,
            phase: Math.random() * Math.PI * 2,
            size: Math.random() < 0.15 ? 2.6 : 1.7,
          })
        }
      }
      groups = next
    }

    function progress() {
      const rect = section!.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      return Math.min(1, Math.max(0, -rect.top / Math.max(1, travel)))
    }

    function frame(time: number) {
      const p = reduceMotion ? 0.6 : progress()
      const form = smoothstep(0.02, 0.45, p) * (1 - smoothstep(0.82, 1, p))
      const t = time / 1000

      if (captionRef.current) {
        captionRef.current.style.opacity = String(smoothstep(0.35, 0.55, p) * (1 - smoothstep(0.8, 0.95, p)))
        captionRef.current.style.transform = `translateY(${(1 - form) * 24}px)`
      }

      ctx!.clearRect(0, 0, width, height)
      ctx!.globalCompositeOperation = 'lighter'

      groups.forEach((group, gi) => {
        ctx!.fillStyle = `rgba(${COLORS[gi]}, ${0.35 + form * 0.6})`
        for (const pt of group) {
          const drift = (1 - form) * 26
          const bx = pt.sx + (pt.tx - pt.sx) * form + Math.sin(t * 0.8 + pt.phase) * drift
          const by = pt.sy + (pt.ty - pt.sy) * form + Math.cos(t * 0.7 + pt.phase) * drift

          if (reduceMotion) {
            pt.x = bx
            pt.y = by
          } else {
            pt.vx += (bx - pt.x) * 0.075
            pt.vy += (by - pt.y) * 0.075
            const dx = pt.x - pointer.x
            const dy = pt.y - pointer.y
            const d2 = dx * dx + dy * dy
            if (d2 < REPEL_RADIUS * REPEL_RADIUS) {
              const d = Math.sqrt(d2) || 1
              const force = (1 - d / REPEL_RADIUS) * 7
              pt.vx += (dx / d) * force
              pt.vy += (dy / d) * force
            }
            pt.vx *= 0.8
            pt.vy *= 0.8
            pt.x += pt.vx
            pt.y += pt.vy
          }
          ctx!.fillRect(pt.x, pt.y, pt.size, pt.size)
        }
      })
      ctx!.globalCompositeOperation = 'source-over'

      if (running && !reduceMotion) raf = requestAnimationFrame(frame)
    }

    function start() {
      if (running) return
      running = true
      raf = requestAnimationFrame(frame)
    }
    function stop() {
      running = false
      cancelAnimationFrame(raf)
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }
    const onResize = () => {
      build()
      if (reduceMotion) requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start()
      else stop()
    })

    document.fonts.ready.then(() => {
      if (cancelled) return
      build()
      io.observe(section)
      if (reduceMotion) requestAnimationFrame(frame)
    })

    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', onResize)
    return () => {
      cancelled = true
      stop()
      io.disconnect()
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
    }
  }, [lines])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="manifesto-title"
      className="relative h-[260vh] border-b border-border/60"
    >
      <div className="sticky top-0 flex h-dvh flex-col items-center justify-end overflow-hidden pb-16">
        <h2 id="manifesto-title" className="sr-only">
          {lines.join(' ')}
        </h2>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 size-full font-heading"
        />
        <div className="relative flex max-w-xl flex-col items-center gap-3 px-6 text-center">
          <p
            ref={captionRef}
            className="text-lg leading-relaxed text-pretty text-muted-foreground opacity-0 md:text-xl"
          >
            {caption}
          </p>
          <p className="font-mono text-[11px] tracking-[0.3em] text-muted-foreground/70 uppercase">
            Keep scrolling · move your cursor through it
          </p>
        </div>
      </div>
    </section>
  )
}
