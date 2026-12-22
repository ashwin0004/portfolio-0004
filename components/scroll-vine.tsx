'use client'

import { useEffect, useRef, useState } from 'react'

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const WIDTH = 40
const SEGMENT = 160

function buildPath(height: number) {
  let d = `M ${WIDTH / 2} 0`
  const segments = Math.ceil(height / SEGMENT)
  for (let i = 0; i < segments; i++) {
    const y0 = i * SEGMENT
    const cx = i % 2 === 0 ? WIDTH - 6 : 6
    d += ` C ${cx} ${y0 + SEGMENT * 0.33}, ${cx} ${y0 + SEGMENT * 0.66}, ${WIDTH / 2} ${y0 + SEGMENT}`
  }
  return d
}

type Leaf = { x: number; y: number; at: number; label: string; side: 1 | -1 }

export function ScrollVine() {
  const [height, setHeight] = useState(0)
  const [leaves, setLeaves] = useState<Leaf[]>([])
  const pathRef = useRef<SVGPathElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const leafRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const measure = () => setHeight(window.innerHeight)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    const path = pathRef.current
    if (!path || !height) return
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`

    const layoutLeaves = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const next: Leaf[] = []
      SECTIONS.forEach((section, i) => {
        const el = document.getElementById(section.id)
        if (!el || max <= 0) return
        const at = Math.min(1, Math.max(0, (el.offsetTop - window.innerHeight * 0.4) / max))
        const point = path.getPointAtLength(length * at)
        next.push({ x: point.x, y: point.y, at, label: section.label, side: i % 2 === 0 ? 1 : -1 })
      })
      setLeaves(next)
    }

    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      path.style.strokeDashoffset = `${length * (1 - progress)}`
      const tip = path.getPointAtLength(length * progress)
      if (tipRef.current) {
        tipRef.current.style.transform = `translate3d(${tip.x}px, ${tip.y}px, 0)`
      }
      leafRefs.current.forEach((leaf) => {
        if (!leaf) return
        leaf.dataset.on = progress >= Number(leaf.dataset.at) - 0.005 ? 'true' : 'false'
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    layoutLeaves()
    update()
    const observer = new ResizeObserver(() => {
      layoutLeaves()
      update()
    })
    observer.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [height])

  useEffect(() => {
    window.dispatchEvent(new Event('scroll'))
  }, [leaves])

  if (!height) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-4 z-40 hidden xl:block"
      style={{ width: WIDTH, height }}
    >
      <svg width={WIDTH} height={height} viewBox={`0 0 ${WIDTH} ${height}`} className="overflow-visible">
        <path d={buildPath(height)} fill="none" className="stroke-border" strokeWidth={1} />
        <path
          ref={pathRef}
          d={buildPath(height)}
          fill="none"
          className="vine-progress stroke-primary"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </svg>
      <div ref={tipRef} className="vine-tip absolute top-0 left-0" />
      {leaves.map((leaf, i) => (
        <div
          key={leaf.label}
          ref={(el) => {
            leafRefs.current[i] = el
          }}
          data-at={leaf.at}
          data-on="false"
          className="vine-leaf absolute top-0 left-0 flex items-center gap-2"
          style={
            {
              transform: `translate3d(${leaf.x}px, ${leaf.y}px, 0)`,
              '--r': leaf.side === 1 ? '-35deg' : '215deg',
            } as React.CSSProperties
          }
        >
          <span className="vine-leaf-shape" />
          <span className="vine-leaf-label font-mono text-[11px] tracking-widest text-primary uppercase">
            {leaf.label}
          </span>
        </div>
      ))}
    </div>
  )
}
