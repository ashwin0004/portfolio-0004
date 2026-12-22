import Image from 'next/image'
import { PointerParallax } from '@/components/interactive'
import { Reveal } from '@/components/reveal'

export function HeroArt() {
  return (
    <Reveal delay={300} className="hidden justify-self-end lg:block">
      <PointerParallax depth={-18}>
        <figure className="relative">
          <div className="arch relative aspect-3/4 w-80 overflow-hidden rounded-t-full border border-primary/30 xl:w-96">
            <PointerParallax depth={34} className="absolute -inset-10">
              <Image
                src="/art/nocturne.png"
                alt="Painted night forest lit by glowing mushrooms, mist and fireflies"
                fill
                priority
                sizes="(min-width: 1280px) 24rem, 20rem"
                className="object-cover"
              />
            </PointerParallax>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent"
            />
          </div>
          <figcaption className="float-chip absolute -bottom-5 -left-10 flex items-center gap-3 rounded-2xl border border-border bg-card/80 px-4 py-3 shadow-xl backdrop-blur-md">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-glow motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent-glow" />
            </span>
            <span className="flex flex-col">
              <span className="text-xs text-muted-foreground">Currently building</span>
              <span className="font-heading text-sm font-semibold">WriteOne</span>
            </span>
          </figcaption>
        </figure>
      </PointerParallax>
    </Reveal>
  )
}
