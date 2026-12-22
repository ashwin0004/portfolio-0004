import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { site } from '@/lib/site'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-16 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 py-28 text-center">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-primary uppercase">
            Contact
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="contact-title"
            className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {"Let's build something great together."}
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {"I'm open to full-time roles, internships and freelance projects. The fastest way to reach me is on LinkedIn — and you can browse my code on GitHub."}
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <LinkedinIcon className="size-4" />
              Connect on LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              <GithubIcon className="size-4" />
              Follow on GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
