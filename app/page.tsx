import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { CursorGlow } from '@/components/cursor-glow'
import { ScrollVine } from '@/components/scroll-vine'
import { Hero } from '@/components/hero'
import { ParticleWords } from '@/components/particle-words'
import { ScrollProgress } from '@/components/scroll-progress'
import { Projects } from '@/components/projects'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { site } from '@/lib/site'

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <ScrollVine />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <ParticleWords
          lines={['DESIGN', '+ CODE']}
          caption="Thousands of small pieces, one experience. That's how I build interfaces — every detail placed with intent."
        />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Built with Next.js</p>
        </div>
      </footer>
    </>
  )
}
