import Image from "next/image";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[88svh] items-end">
      <Image
        src={media.motherHold.src}
        alt={media.motherHold.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_25%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/35 to-plum/15" />
      <div className="relative z-10 w-full px-6 pb-12 pt-28 md:px-14 md:pb-16">
        <Eyebrow on="photo">The heart of The Hills</Eyebrow>
        <p className="font-emotion mt-5 text-[clamp(1.6rem,2.4vw,2.2rem)] text-linen">{site.tagline}</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.7rem,5.4vw,5rem)] text-linen">Where a mother finds her village.</h1>
        <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-linen">{site.positioning}.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/the-hills/the-retreat">Discover The Retreat</Button>
          <Button href="/the-hills/our-story" variant="lineLight">
            Our Story
          </Button>
        </div>
      </div>
    </section>
  );
}
