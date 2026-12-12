import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubCare, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Care",
  description: `Care at ${site.hubName} in Manjeri begins with the mother.`,
  path: "/perinatal-hub/services",
  siteName: site.hubName,
});

const grounds = [
  "bg-rose/15 border-rose/40",
  "bg-gold/25 border-gold/55",
  "bg-sage/15 border-sage/40",
  "bg-plum text-linen border-plum",
] as const;

export default function HubCarePage() {
  return (
    <>
      <CinematicHero photo={media.finger} eyebrow="Care" title="Care that begins with her.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Expert pregnancy and postnatal care, personalised for a mother and her little one.
        </p>
      </CinematicHero>

      <section className="px-6 pb-16 pt-20 md:px-12 md:pt-24 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>In Manjeri</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)]">Begun by women, for women.</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed">
            Moby Perinatal Hub was opened so a new mother could rest and be looked after. A mother is not left to find
            her way alone.
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <ul className="mx-auto grid max-w-[1300px] gap-5 md:grid-cols-2">
          {hubCare.map((item, index) => (
            <li key={item.name} className="h-full">
              <Reveal delay={index * 0.06} className="h-full">
                <article
                  className={`lift group flex h-full min-h-[15rem] flex-col justify-between gap-10 rounded-[2rem] border px-7 py-10 md:px-9 md:py-12 ${grounds[index]}`}
                >
                  <p className="font-serif text-[1.4rem] leading-none text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight">{item.name}</h3>
                    <p
                      className={`mt-4 max-w-sm text-[1.02rem] leading-relaxed ${
                        index === 3 ? "text-linen/85" : "text-plum/80"
                      }`}
                    >
                      {item.line}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 pb-24 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[2rem] border border-gold/60 px-7 py-14 text-center md:px-16 md:py-16">
          <div className="mx-auto max-w-xl">
            <h2 className="text-[clamp(1.7rem,2.8vw,2.4rem)]">Tell us where you are in it.</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed">
              What care looks like is agreed with you — the weeks you need, and who is with you.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/perinatal-hub/contact">Write to the Hub</Button>
              <Button href="/perinatal-hub/facilities" variant="line">
                Facilities
              </Button>
            </div>
            <Link
              href="/the-hills"
              className="group mt-9 inline-flex items-center gap-2 text-sm text-plum/70 transition-colors hover:text-sage"
            >
              Looking for the hilltop retreat? The Hills by Moby
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
