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
      <p className="flex items-center gap-3 text-sm font-medium tracking-wide text-primary uppercase">
        <span aria-hidden="true" className="eyebrow-line h-px w-8 bg-primary" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
      >
        {title.split(' ').map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="word" style={{ '--w': i } as React.CSSProperties}>
              {word}
            </span>{' '}
          </span>
        ))}
      </h2>
    </Reveal>
  )
}
