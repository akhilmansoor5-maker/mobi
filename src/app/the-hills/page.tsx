import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { GemCards } from "@/components/GemCards";
import { HomeHero } from "@/components/HomeHero";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { Statement } from "@/components/Statement";
import { ValueFlow } from "@/components/ValueFlow";
import { media } from "@/lib/media";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="px-6 pb-16 pt-20 md:px-12 md:pb-20 md:pt-28 lg:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow center>The heart of The Hills</Eyebrow>
          <h2 className="mt-6 text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.1]">
            When a baby is born,
            <span className="block text-rose">a mother is born too.</span>
          </h2>
          <div className="mx-auto mt-9 h-px w-12 bg-gold" aria-hidden="true" />
          <p className="mx-auto mt-9 max-w-xl text-[1.05rem] leading-relaxed">
            Everyone gathers for the baby. Moby gathers for her — a village of rest, care and company, begun by women
            in Malabar.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-16 grid max-w-[1300px] gap-6 lg:grid-cols-12 lg:items-end">
          <div className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] lg:col-span-9">
            <PlaceImage photo={media.motherHold} className="drift" sizes="(min-width: 1024px) 70vw, 100vw" />
          </div>
          <p className="font-serif text-[1.35rem] leading-snug text-plum/80 lg:col-span-3 lg:pb-6">
            Someone else in the room, so she is not the only one awake.
          </p>
        </Reveal>
      </section>

      <ValueFlow eyebrow="How we care" title="Four things we hold to." />

      <GemCards intro="Four ways to stay on the hilltop, each one built around the same promise." />

      <div className="flex justify-center px-6">
        <Button href="/the-hills/the-retreat">Explore The Retreat</Button>
      </div>

      <Statement />
    </>
  );
}
