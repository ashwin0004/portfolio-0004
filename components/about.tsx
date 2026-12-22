import { GraduationCap } from 'lucide-react'
import { Spotlight } from '@/components/interactive'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { education } from '@/lib/site'

const focus = [
  {
    title: 'Frontend & UI/UX',
    text: 'Interfaces that feel considered — built in React with design thinking from the first sketch.',
  },
  {
    title: 'Performance',
    text: 'Fast loads, smooth motion and lean bundles, measured rather than guessed.',
  },
  {
    title: 'Accessibility',
    text: 'Semantic, keyboard-friendly experiences that work for everyone.',
  },
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-16 border-b border-border/60"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="about-title"
            eyebrow="Background"
            title="Great code is invisible."
          />
          <Reveal delay={200}>
            <Spotlight className="rounded-2xl">
              <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                    {education.period}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-xs tracking-widest text-primary uppercase">
                    Education · {education.note}
                  </p>
                  <h3 className="font-heading text-xl font-semibold">{education.degree}</h3>
                  <p className="text-muted-foreground">{education.school}</p>
                </div>
              </div>
            </Spotlight>
          </Reveal>
        </div>

        <div className="flex flex-col gap-10">
          <Reveal delay={100}>
            <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                {"I'm a final-year BCA student at Kannur University with a deep passion for "}
                <span className="text-foreground">frontend development, UI/UX design, performance optimization</span>
                {' and '}
                <span className="text-foreground">web accessibility</span>
                {'. I believe great code is invisible — it lets the user experience take center stage.'}
              </p>
              <p>
                My approach blends technical rigor with design thinking, so the applications I build are
                not only robust but refined and intuitive to navigate.
              </p>
            </div>
          </Reveal>
          <dl className="grid gap-6 sm:grid-cols-3">
            {focus.map((item, i) => (
              <Reveal key={item.title} delay={150 + i * 80}>
                <div className="flex flex-col gap-2 border-t border-border pt-4">
                  <dt className="font-heading font-semibold">{item.title}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{item.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
