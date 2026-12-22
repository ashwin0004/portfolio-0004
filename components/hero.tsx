import { ArrowDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { site } from '@/lib/site'

const stack = ['React', 'Next.js', 'Node.js', 'TypeScript', 'Convex']

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="aurora">
          <div className="aurora-band aurora-band-1" />
          <div className="aurora-band aurora-band-2" />
          <div className="aurora-band aurora-band-3" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--border)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border)_40%,transparent)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Open to software development opportunities
          </p>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={80}>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              {site.name}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-shimmer w-fit font-heading text-2xl font-medium sm:text-3xl">
              {site.role}
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              I build modern web applications using React, Next.js, Node.js and
              modern web technologies — from polished interfaces to the APIs
              behind them.
            </p>
          </Reveal>
        </div>

        <Reveal delay={320}>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              View my work
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/60 px-5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/60 px-5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <ul
            aria-label="Core stack"
            className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border/60 pt-6 text-sm text-muted-foreground"
          >
            {stack.map((item) => (
              <li key={item} className="font-mono">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
