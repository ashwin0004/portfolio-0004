import { Reveal } from '@/components/reveal'

export function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string
  title: string
  id: string
}) {
  return (
    <Reveal className="flex flex-col gap-3">
      <p className="text-sm font-medium tracking-wide text-primary uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
    </Reveal>
  )
}
