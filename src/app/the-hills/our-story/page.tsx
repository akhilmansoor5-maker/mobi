import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Story",
  description:
    "The story of Moby: friends in Malabar who rebuilt the village around new mothers, from Moby Perinatal Hub in Manjeri to The Hills.",
  path: "/the-hills/our-story",
});

const generations = [
  {
    label: "Before",
    text: "A new mother was never left to find her way alone. There were always women around her.",
  },
  {
    label: "Passed on",
    text: "Wisdom moved quietly from one woman to another, and nobody had to ask for it.",
  },
  {
    label: "Then",
    text: "Homes changed, families grew smaller, and that village began to disappear.",
  },
  {
    label: "Now",
    text: "The world still gathers for the baby.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <CinematicHero
        photo={media.twoWomen}
        eyebrow="Our story"
        title="When a baby is born, a mother is born too."
        height="compact"
        tone="sage"
      >
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          And just as it takes a village to raise a child, it takes a village to raise a mother.
        </p>
      </CinematicHero>

      <section className="px-6 pb-14 pt-14 md:px-12 md:pb-16 md:pt-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Four generations</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)]">How the village faded.</h2>
        </Reveal>

        <ol className="mx-auto mt-16 max-w-[980px]">
          {generations.map((item, index) => (
            <li key={item.label}>
              <Reveal delay={index * 0.06}>
                <div
                  className={`flex flex-col gap-3 py-8 md:flex-row md:items-baseline md:gap-10 ${
                    index % 2 === 1 ? "md:ml-auto md:max-w-[80%] md:flex-row-reverse md:text-right" : "md:max-w-[80%]"
                  }`}
                >
                  <p className="shrink-0 font-serif text-[1.4rem] leading-none text-gold md:w-28">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="font-serif text-[clamp(1.5rem,2.2vw,2rem)] leading-none">{item.label}</h3>
                    <p className="mt-3 text-[1.05rem] leading-relaxed text-plum/80">{item.text}</p>
                  </div>
                </div>
              </Reveal>
              {index < generations.length - 1 ? (
                <div className="mx-auto h-10 w-px bg-gold/50" aria-hidden="true" />
              ) : null}
            </li>
          ))}
        </ol>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center">
          <div className="mx-auto h-px w-12 bg-gold" aria-hidden="true" />
          <p className="mt-10 font-serif text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.15] text-rose">
            But who gathers around the mother?
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <Reveal className="relative mx-auto max-w-[1300px]">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[16/9] lg:aspect-[21/9]">
            <PlaceImage
              photo={media.twoWomen}
              className="drift object-[center_20%]"
              sizes="(min-width: 1024px) 90vw, 100vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-7 text-linen md:p-12">
              <Eyebrow on="sage">Their story</Eyebrow>
              <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,3.4vw,3rem)]">
                Women who came together to care for women.
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-[38rem] text-center">
          <div className="space-y-8 font-serif text-[clamp(1.15rem,2vw,1.35rem)] leading-[1.7] text-plum/90">
            <p>
              The founders were friends in Malabar who simply loved being together. There was chai, there was laughter,
              and there was always something to talk about.
            </p>
            <p className="text-rose">
              They weren&apos;t trying to build anything. Then an idea arrived in an ordinary conversation: a business
              built around the care new mothers once received at home.
            </p>
            <p>
              They knew this because they had seen it in their sisters, their neighbours, and sometimes in their own
              lives. In Malabar, they dared to begin, and they did it together.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="px-6 pb-14 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1300px] gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Link
              href="/perinatal-hub"
              className="lift group flex h-full flex-col justify-between gap-12 rounded-[2rem] border border-rose/40 bg-rose/12 px-7 py-10 hover:border-gold md:px-9 md:py-12"
            >
              <div>
                <Eyebrow>Manjeri</Eyebrow>
                <h2 className="mt-4 text-[clamp(1.8rem,2.6vw,2.4rem)]">Moby Perinatal Hub</h2>
                <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-plum/80">
                  {site.hubOpenedYear
                    ? `In ${site.hubOpenedYear}, in Manjeri, the Hub opened its doors.`
                    : "In Manjeri, the Hub opened its doors."}{" "}
                  A new mother could rest, and be looked after.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm text-sage">
                The Perinatal Hub
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between gap-12 rounded-[2rem] bg-plum px-7 py-10 text-linen md:px-12 md:py-14">
              <div>
                <Eyebrow on="sage">The Hills</Eyebrow>
                <h2 className="mt-4 text-[clamp(1.8rem,2.8vw,2.6rem)]">The next chapter</h2>
                <p className="mt-6 max-w-xl font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-snug text-linen/90">
                  Moby is what the village once was, rebuilt by women who refused to let it fade.
                </p>
              </div>
              <Link
                href="/the-hills/the-retreat"
                className="inline-flex items-center gap-2 self-start border-b border-gold pb-1 text-sm uppercase tracking-[0.18em] text-linen transition-colors hover:text-gold"
              >
                The Retreat
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      <ClosingInvite
        eyebrow="Begin"
        title="The village is waiting on the hilltop."
        text="Tell us when you are due and we will plan the stay around her."
      />
    </>
  );
}