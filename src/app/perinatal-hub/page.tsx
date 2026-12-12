import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubCare, site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: site.hubName,
    description: `${site.hubName} in ${site.hubPlace}. Expert pregnancy and postnatal care, personalised for a mother and her little one.`,
    path: "/perinatal-hub",
    siteName: site.hubName,
  }),
  title: { absolute: `${site.hubName} | ${site.hubPlace}` },
};

export default function HubHomePage() {
  return (
    <>
      <CinematicHero
        photo={media.bedTogether}
        eyebrow={site.hubPlace}
        tagline="The first Moby."
        title={site.hubName}
        focus="object-[center_40%]"
      >
        <p className="mx-auto max-w-xl text-[1.05rem] leading-relaxed">
          Expert pregnancy and postnatal care. Personalised care for you and your little one.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/perinatal-hub/contact">Write to the Hub</Button>
          <Button href="/perinatal-hub/services" variant="lineLight">
            Care
          </Button>
        </div>
      </CinematicHero>

      <section className="px-6 pb-16 pt-20 md:px-12 md:pt-24 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Manjeri, Malappuram</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.12]">
            Where the first Moby
            <span className="block text-rose">opened its doors.</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-[1100px] gap-10 md:grid-cols-3">
          {[
            site.hubOpenedYear
              ? `In ${site.hubOpenedYear}, in Manjeri, Moby Perinatal Hub opened its doors.`
              : "In Manjeri, Moby Perinatal Hub opened its doors.",
            "A place where a new mother could finally rest, heal and be looked after the way she deserves.",
            "There was no grand launch. One mother told her sister, and trust travelled from one conversation to the next.",
          ].map((text, index) => (
            <Reveal key={text} delay={index * 0.08}>
              <p className="border-t border-gold/60 pt-6 text-[1.05rem] leading-relaxed">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] items-stretch gap-5 lg:grid-cols-12">
          <div className="group relative min-h-[18rem] overflow-hidden rounded-[2rem] lg:col-span-7">
            <PlaceImage photo={media.motherWindow} className="drift" sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <div className="flex flex-col justify-between gap-10 rounded-[2rem] bg-rose/15 px-7 py-10 md:px-9 md:py-12 lg:col-span-5">
            <div>
              <Eyebrow>Her care</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.8rem,2.8vw,2.5rem)]">Care that begins with her.</h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-plum/80">
                The founders were friends in Malabar. They began this care together, so a new mother would not be left
                to find her way alone.
              </p>
            </div>
            <Link
              href="/perinatal-hub/team"
              className="group inline-flex items-center gap-2 self-start border-b border-gold pb-1 text-sm uppercase tracking-[0.18em] text-sage transition-colors hover:text-plum"
            >
              The care team
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>What the Hub holds</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.2vw,2.9rem)]">Four areas of care.</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed">
            What each one includes is set out with you, for the mother it is for.
          </p>
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-[1300px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hubCare.map((item, index) => (
            <li key={item.name} className="h-full">
              <Reveal delay={index * 0.08} className="h-full">
                <Link
                  href="/perinatal-hub/services"
                  className="lift group flex h-full min-h-[13rem] flex-col justify-between gap-8 rounded-[1.5rem] border border-sage/20 px-6 py-8 hover:border-gold"
                >
                  <span className="font-serif text-[1.4rem] leading-none text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="block">
                    <h3 className="font-serif text-[1.5rem] leading-tight">{item.name}</h3>
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-plum/80">{item.line}</p>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[2rem] bg-sage px-7 py-14 text-center text-linen md:px-16 md:py-20">
          <div className="mx-auto max-w-2xl">
            <Eyebrow on="sage" center>
              The next chapter
            </Eyebrow>
            <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,3rem)]">The Hills by Moby</h2>
            <p className="mt-4 font-serif text-[clamp(1.5rem,2.4vw,2rem)] text-linen/90">{site.tagline}</p>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-linen/85">{site.positioning}.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/the-hills" variant="linen">
                The Hills by Moby
              </Button>
              <Button href="/the-hills/contact" variant="lineLight">
                Plan your stay
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
