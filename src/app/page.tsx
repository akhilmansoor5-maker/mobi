import Image from "next/image";
import { Button, TextLink } from "@/components/Button";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { HomeHero } from "@/components/HomeHero";
import { Reveal } from "@/components/Reveal";
import { Statement } from "@/components/Statement";
import { media, pillars } from "@/lib/media";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="px-6 py-14 md:px-12 md:py-16 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] items-end gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Eyebrow>The heart of Moby</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[clamp(2rem,3.6vw,3.2rem)]">
              When a baby is born, a mother is born too.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.08}>
            <p className="text-[1.05rem] leading-relaxed">
              Everyone gathers for the baby. Moby gathers for her — a village of rest, care and company, begun by women
              in Manjeri.
            </p>
            <div className="mt-6">
              <TextLink href="/our-story">Discover Our Story</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-6 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => (
            <article
              key={item.n}
              className="flex min-h-44 flex-col justify-between rounded-2xl bg-linen-deep px-6 py-6"
            >
              <p className="text-sm tracking-[0.18em] text-rose-deep">{item.n}</p>
              <div>
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-plum-soft">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-8 md:px-12 lg:px-16">
        <div className="relative mx-auto min-h-[420px] max-w-[1200px] overflow-hidden rounded-3xl md:min-h-[460px]">
          <Image
            src={media.forestBed.src}
            alt={media.forestBed.alt}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2a2420]/75 via-[#2a2420]/35 to-transparent" />
          <div className="relative flex h-full min-h-[420px] max-w-lg flex-col justify-end p-7 text-linen md:min-h-[460px] md:p-12">
            <Eyebrow on="photo">A place to belong</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.1rem)]">Your time to pause. Your space to heal.</h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-linen/90">
              The Hills by Moby is the next chapter of a care that began among friends in Manjeri. A retreat for rest,
              comfort, and the warmth of being looked after.
            </p>
            <div className="mt-7">
              <Button href="/the-retreat" variant="lineLight">
                Explore The Retreat
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Statement />

      <ClosingInvite
        title="Your journey into motherhood deserves a beautiful beginning."
        text="Come find your village at Moby."
      />
    </>
  );
}
