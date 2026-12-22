import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const focus = [
  {
    title: 'Frontend',
    text: 'Responsive, accessible interfaces with React and Next.js.',
  },
  {
    title: 'Backend',
    text: 'APIs and real-time data with Node.js and Convex.',
  },
  {
    title: 'Product mindset',
    text: 'Shipping features that solve real problems for real users.',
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
        <SectionHeading
          id="about-title"
          eyebrow="About me"
          title="Building the web, end to end."
        />
        <div className="flex flex-col gap-10">
          <Reveal delay={100}>
            <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                {"I'm Ashwin Biju, a full stack developer who enjoys turning ideas into fast, reliable web applications. I work across the stack — designing clean user interfaces, building the server logic behind them, and connecting everything with a solid data layer."}
              </p>
              <p>
                {"I care about readable code, thoughtful UX, and tools that make collaboration easier — which is what led me to build projects like WriteOne."}
              </p>
            </div>
          </Reveal>
          <dl className="grid gap-6 sm:grid-cols-3">
            {focus.map((item, i) => (
              <Reveal key={item.title} delay={150 + i * 80}>
                <div className="flex flex-col gap-2 border-t border-border pt-4">
                  <dt className="font-heading font-semibold">{item.title}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
