import { ArrowDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Fireflies } from '@/components/fireflies'
import { HeroArt } from '@/components/hero-art'
import { GlowName, Magnetic } from '@/components/interactive'
import { Reveal } from '@/components/reveal'
import { site } from '@/lib/site'

const stack = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma']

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
      <Fireflies />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-background"
      />

      <div className="hero-exit relative mx-auto grid min-h-[calc(100dvh-4rem)] max-w-6xl items-center gap-14 px-6 pt-16 pb-40 lg:grid-cols-[1.3fr_1fr] lg:pt-12">
        <div className="flex flex-col gap-10">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary motion-reduce:animate-none" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              Available for new opportunities
            </p>
          </Reveal>

          <div className="flex flex-col gap-6">
            <h1 className="font-heading text-6xl font-semibold tracking-tight sm:text-7xl xl:text-8xl">
              <span className="sr-only">{site.name}</span>
              <GlowName text={site.name} />
            </h1>
            <Reveal delay={500}>
              <p className="text-shimmer w-fit font-heading text-2xl font-medium sm:text-3xl">
                {site.role}
              </p>
            </Reveal>
            <Reveal delay={600}>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
                Crafting fast, scalable &amp; user-focused web experiences. I specialize in
                React, JavaScript and UI/UX design — turning complex problems into
                elegant, intuitive digital products.
              </p>
            </Reveal>
          </div>

          <Reveal delay={700}>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="btn-glow inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground"
                >
                  View my work
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
                >
                  <LinkedinIcon className="size-4" />
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={800}>
            <ul
              aria-label="Core stack"
              className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border/60 pt-6 text-sm text-muted-foreground"
            >
              {stack.map((item) => (
                <li key={item} className="font-mono transition-colors hover:text-primary">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <HeroArt />
      </div>

      <a
        href="#about"
        className="dewdrop absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <span className="sr-only">Scroll to About section</span>
        <span aria-hidden="true" className="dewdrop-stem" />
        <span aria-hidden="true" className="dewdrop-drop" />
        <span aria-hidden="true" className="dewdrop-ripple" />
        <span aria-hidden="true" className="dewdrop-ripple dewdrop-ripple-late" />
        <span
          aria-hidden="true"
          className="dewdrop-label font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase"
        >
          Scroll
        </span>
      </a>
    </section>
  )
}
