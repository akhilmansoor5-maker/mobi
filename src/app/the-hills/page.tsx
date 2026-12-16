import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { GemCards } from "@/components/GemCards";
import { HomeHero } from "@/components/HomeHero";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { Statement } from "@/components/Statement";
import { ValueFlow } from "@/components/ValueFlow";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="px-5 pb-8 pt-8 sm:px-6 md:px-12 md:pb-12 md:pt-12 lg:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow center>The heart of The Hills</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,7vw,4.4rem)] leading-[1.1] sm:mt-5">
            When a baby is born,
            <span className="block text-rose">a mother is born too.</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-12 bg-gold sm:mt-7" aria-hidden="true" />
          <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed sm:mt-7 sm:text-[1.05rem]">
            Everyone gathers for the baby. Moby gathers for her — a village of rest, care and company, begun by women
            in Malabar.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-8 grid max-w-[1300px] gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] sm:aspect-[16/10] sm:rounded-[2rem] lg:col-span-7 lg:aspect-[5/4]">
            <PlaceImage photo={media.motherHold} className="drift" sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="font-serif text-[clamp(1.35rem,4.5vw,2rem)] leading-snug text-plum">
              Someone else in the room, so she is not the only one awake.
            </p>
            <p className="mt-4 text-[1rem] leading-relaxed text-plum/85 sm:mt-5 sm:text-[1.05rem]">
              The Hills holds the prasavaraksha tradition as hospitality — warm, assured, and never rushed — with
              medical care quietly close by.
            </p>
            <p className="mt-3 text-[1rem] leading-relaxed text-plum/85 sm:mt-4 sm:text-[1.05rem]">
              {site.promise} Because every mother deserves a village.
            </p>
            <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage sm:mt-6 sm:text-[0.72rem]">
              Rest · Restore · Rise
            </p>
          </div>
        </Reveal>
      </section>

      <ValueFlow eyebrow="How we care" title="Four things we hold to." />

      <GemCards intro="Four ways to stay on the hilltop, each one built around the same promise." />

      <section className="px-6 pb-4 pt-2 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-[900px] rounded-[2rem] border border-sage/20 bg-sage/[0.06] px-6 py-10 text-center md:px-12 md:py-12">
          <Eyebrow center>The Retreat</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.7rem,2.8vw,2.4rem)]">Four stays. One promise of care.</h2>
          <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-plum/80">
            Explore the Gem Collection, the floors of the hill, and the suites held quietly for her.
          </p>
          <div className="mt-7 flex justify-center">
            <Button href="/the-hills/the-retreat">Explore The Retreat</Button>
          </div>
        </Reveal>
      </section>

      <Statement />
    </>
  );
}
