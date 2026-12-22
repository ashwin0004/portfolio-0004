import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { projects, site } from '@/lib/site'

type Project = (typeof projects)[number]

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lg shadow-background/40 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl hover:shadow-primary/10">
      <div className="relative aspect-16/10 overflow-hidden bg-muted">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent"
        />
        <span className="absolute top-4 left-4 rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
        <div className="flex flex-col gap-3">
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-balance">
            {project.title}
          </h3>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            {project.description}
          </p>
        </div>

        <ul aria-label="Highlights" className="flex flex-col gap-2 text-sm">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="size-3" aria-hidden="true" />
              </span>
              <span className="text-foreground/90">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:border-primary"
          >
            <GithubIcon className="size-4" />
            View code
            <span className="sr-only"> for {project.title}</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-16 border-b border-border/60"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="projects-title"
            eyebrow="Featured projects"
            title="Selected work."
          />
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            More on GitHub
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 120} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
