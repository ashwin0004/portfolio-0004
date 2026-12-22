import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { CursorGlow } from '@/components/cursor-glow'
import { ScrollVine } from '@/components/scroll-vine'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { site } from '@/lib/site'

export default function Page() {
  return (
    <>
      <CursorGlow />
      <ScrollVine />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          <p>Built with Next.js</p>
        </div>
      </footer>
    </>
  )
}
