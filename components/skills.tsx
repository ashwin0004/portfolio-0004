import { Spotlight } from '@/components/interactive'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { skillGroups } from '@/lib/site'

const marqueeWords = skillGroups.flatMap((group) => group.items)

function Marquee() {
  const words = [...marqueeWords, ...marqueeWords]
  return (
    <div
      aria-hidden="true"
      className="marquee relative overflow-hidden py-4 mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="marquee-track flex w-max items-center gap-12">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center gap-12">
            <span className="text-outline font-heading text-5xl font-semibold tracking-tight md:text-7xl">
              {word}
            </span>
            <span className="size-2 rotate-45 bg-primary/60" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-16 overflow-hidden border-b border-border/60"
    >
      <div className="flex flex-col gap-12 py-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionHeading
            id="skills-title"
            eyebrow="Technical arsenal"
            title="Tools I use to ship."
          />
        </div>
        <Marquee />
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 90} className="h-full">
              <Spotlight className="h-full rounded-2xl">
                <div className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-medium text-muted-foreground">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs text-primary">
                      {String(group.items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-secondary px-3 py-1 font-heading text-sm font-medium text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
