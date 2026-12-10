import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { floors, site, stays, suites } from "@/lib/site";

export const metadata = pageMeta({
  title: "The Retreat",
  description:
    "The Hills by Moby is a Kerala hilltop wellness retreat. The Gem Collection, the floors of the hill, and two named suites.",
  path: "/the-hills/the-retreat",
});

export default function RetreatPage() {
  return (
    <>
      <CinematicHero photo={media.motherHold} eyebrow="The Retreat" title="Find your quiet. Find your village.">
        <p className="max-w-lg text-[1.05rem] leading-relaxed">
          {site.positioning}. The prasavaraksha tradition, held as hospitality, with medical care quietly close by.
        </p>
      </CinematicHero>

      <section className="px-6 py-14 md:px-12 lg:px-16">
        <div className="mx-auto max-w-[1000px]">
          <Reveal>
            <p className="max-w-2xl text-[clamp(1.35rem,2.2vw,1.8rem)] leading-snug">
              The first home of this care was Moby Perinatal Hub in Manjeri. This chapter is a place to come and stay,
              inside a slower kind of attention.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-[1000px]">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-sage">The Gem Collection</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)]">Four stays. One promise of care.</h2>
          <ol className="mt-8">
            {stays.map((stay, index) => (
              <li key={stay.name} className="flex items-end justify-between gap-6 border-t border-gold/60 py-6">
                <h3 className="font-serif text-[clamp(2.2rem,5vw,4rem)] leading-none">{stay.name}</h3>
                <span className="pb-1 text-sm tracking-[0.18em] text-sage">{String(index + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-sage px-6 py-16 text-linen md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1000px]">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">Climbing the hill</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)]">Four floors. One climb.</h2>
          <ol className="mt-10">
            {floors.map((floor) => (
              <li key={floor.name} className="grid items-baseline gap-2 border-t border-linen/25 py-6 sm:grid-cols-12">
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-gold sm:col-span-3">{floor.level}</p>
                <h3 className="font-serif text-[clamp(2rem,4vw,3.2rem)] leading-none sm:col-span-9">{floor.name}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-2">
          {suites.map((suite) => (
            <article key={suite.name} className="border-t border-sage pt-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-sage">Accommodation</p>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)]">{suite.name}</h2>
            </article>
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
