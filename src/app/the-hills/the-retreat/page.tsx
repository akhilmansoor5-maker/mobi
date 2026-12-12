import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { GemCards } from "@/components/GemCards";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { floors, site, suites } from "@/lib/site";

export const metadata = pageMeta({
  title: "The Retreat",
  description:
    "The Hills by Moby is a Kerala hilltop wellness retreat. The Gem Collection, the floors of the hill, and two named suites.",
  path: "/the-hills/the-retreat",
});

export default function RetreatPage() {
  return (
    <>
      <CinematicHero
        photo={media.mist}
        eyebrow="The Retreat"
        tagline={site.tagline}
        title="Find your quiet. Find your village."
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
        </Reveal>

        <ol className="mx-auto mt-14 grid max-w-[1300px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          {floors.map((floor, index) => (
            <li key={floor.name} style={{ marginBottom: `${index * 0.9}rem` }}>
              <Reveal delay={index * 0.08}>
                <article className="lift group rounded-[1.5rem] border border-sage/25 bg-sage/[0.07] px-6 py-8 hover:border-gold">
                  <p className="font-serif text-[1.4rem] leading-none text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-5 text-[0.68rem] uppercase tracking-[0.26em] text-sage">{floor.level}</p>
                  <h3 className="mt-2 font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] leading-none">{floor.name}</h3>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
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
                className={`lift group flex min-h-[20rem] flex-col justify-between rounded-[2rem] px-7 py-10 md:px-10 md:py-14 ${
                  index === 0 ? "bg-plum text-linen" : "border border-sage/30 bg-sage/[0.1] text-plum"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="block h-4 w-4 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg]"
                />
                <span className="block">
                  <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-none">{suite.name}</h3>
                  <span
                    className={`mt-5 inline-flex items-center gap-2 border-b pb-1 text-sm uppercase tracking-[0.18em] transition-colors ${
                      index === 0 ? "border-gold text-linen group-hover:text-gold" : "border-sage text-sage"
                    }`}
                  >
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
