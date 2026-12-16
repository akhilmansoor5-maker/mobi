import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { GemCards } from "@/components/GemCards";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { floors, site, suites } from "@/lib/site";

export const metadata = pageMeta({
  title: "Retreat Experience",
  description:
    "The Hills by Moby is a Kerala hilltop wellness retreat. The Gem Collection, the floors of the hill, and two named suites.",
  path: "/the-hills/the-retreat",
});

const suitePhotos = [media.motherClose, media.bedTogether] as const;

export default function RetreatPage() {
  return (
    <>
      <CinematicHero
        photo={media.mist}
        eyebrow="Retreat Experience"
        tagline={site.tagline}
        title={
          <>
            Find your quiet.
            <span className="mt-1 block">Find your village.</span>
          </>
        }
      >
        <p className="mx-auto max-w-xl text-[1.05rem] leading-relaxed">
          {site.positioning}. The prasavaraksha tradition, held as hospitality, with medical care quietly close by.
        </p>
      </CinematicHero>

      <section className="px-6 pb-4 pt-16 md:px-12 md:pt-20 lg:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug">
            The first home of this care was Moby Perinatal Hub in Manjeri. This chapter is a place to come and stay,
            inside a slower kind of attention.
          </p>
        </Reveal>
      </section>

      <GemCards intro="Four stays, each with its own weight of care. Lengths and rates are confirmed with you directly." />

      <section className="px-6 pb-20 pt-4 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Climbing the hill</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.2vw,3rem)] lg:whitespace-nowrap">Four Floors. One Climb.</h2>
          <p className="mx-auto mt-4 max-w-lg text-[1.05rem] leading-relaxed text-plum/80">
            One house, read from the ground up — four floors, one progression of care.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 max-w-[420px]">
          <ol className="flex flex-col-reverse gap-2">
            {floors.map((floor, index) => {
              const fromTop = floors.length - 1 - index;
              const sageBand = fromTop % 2 === 0;
              return (
                <li key={floor.name}>
                  <Reveal delay={fromTop * 0.06}>
                    <article
                      className={`lift group flex items-center justify-between gap-4 rounded-xl px-5 py-4 shadow-[0_10px_28px_-18px_rgba(70,96,76,0.55)] transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none ${
                        sageBand
                          ? "bg-sage text-linen"
                          : "border border-sage/25 bg-linen text-plum"
                      }`}
                      style={{ width: `${88 + fromTop * 4}%`, marginInline: "auto" }}
                    >
                      <div>
                        <p
                          className={`text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${
                            sageBand ? "text-linen/75" : "text-sage"
                          }`}
                        >
                          {floor.level}
                        </p>
                        <h3 className="mt-1 font-serif text-[clamp(1.25rem,2vw,1.55rem)] leading-none">
                          {floor.name}
                        </h3>
                      </div>
                      <p className="font-serif text-[1.5rem] leading-none text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-center text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-sage/70">
            Ground · upward
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Accommodation</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.2vw,3rem)]">Two suites, both held quietly.</h2>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-[1300px] gap-5 md:grid-cols-2">
          {suites.map((suite, index) => (
            <Reveal key={suite.name} delay={index * 0.08}>
              <Link
                href="/the-hills/contact"
                className="lift group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] text-linen md:min-h-[26rem]"
              >
                <PlaceImage
                  photo={suitePhotos[index]}
                  className="drift transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    index === 0 ? "from-plum/90 via-plum/55 to-plum/20" : "from-sage/90 via-sage/55 to-plum/25"
                  }`}
                  aria-hidden="true"
                />
                <span className="relative z-10 flex flex-col gap-5 px-7 py-10 md:px-10 md:py-12">
                  <span
                    aria-hidden="true"
                    className="block h-4 w-4 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg]"
                  />
                  <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-none">{suite.name}</h3>
                  <span className="inline-flex items-center gap-2 self-start border-b border-gold pb-1 text-sm uppercase tracking-[0.18em] text-linen transition-colors group-hover:text-gold">
                    Ask about this suite
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ClosingInvite
        eyebrow="An enquiry"
        title="If this is the village you have been looking for, begin here."
        text="Tell us a little about you. We will take the conversation from there."
        label="Plan your stay"
      />
    </>
  );
}
