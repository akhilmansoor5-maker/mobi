import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { PendingTag } from "@/components/Pending";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media, type Photo } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubCare, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Care",
  description: `Care at ${site.hubName} in Manjeri begins with the mother.`,
  path: "/perinatal-hub/services",
  siteName: site.hubName,
});

const carePhotos: Photo[] = [media.motherWindow, media.bedTogether, media.finger, media.motherHold];

const residentialParts = [
  { name: "Mother care", line: "Rest, recovery, and reassurance." },
  { name: "Baby care", line: "Held in the same attention." },
  { name: "Daily support & meals", line: "Nothing left for her to carry." },
];

export default function HubCarePage() {
  return (
    <>
      <CinematicHero photo={media.finger} eyebrow="Care" title="Care that begins with her.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Expert pregnancy and postnatal care, personalised for a mother and her little one.
        </p>
      </CinematicHero>

      <section className="px-6 pb-12 pt-16 md:px-12 md:pt-20 lg:px-16">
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
                <article className="lift group relative flex h-full min-h-[17rem] flex-col justify-end overflow-hidden rounded-[2rem] text-linen md:min-h-[19rem]">
                  <PlaceImage
                    photo={carePhotos[index]}
                    className="drift transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sage/85 via-sage/45 to-plum/20" aria-hidden="true" />
                  <div className="relative z-10 px-7 py-9 md:px-9">
                    <p className="font-serif text-[1.4rem] leading-none text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-4 font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight">{item.name}</h3>
                    <p className="mt-3 max-w-sm text-[1.02rem] leading-relaxed text-linen/90">{item.line}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="residential-care" className="scroll-mt-24 px-5 pb-16 sm:px-6 md:px-12 md:pb-20 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] overflow-hidden rounded-[1.75rem] bg-rose/[0.1] sm:rounded-[2rem] lg:grid-cols-12">
          <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-[32rem]">
            <PlaceImage photo={media.motherCarry} className="drift object-[center_35%]" sizes="(min-width: 1024px) 42vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/60 via-transparent to-transparent" aria-hidden="true" />
            <p className="absolute bottom-5 left-6 font-serif text-[2.6rem] leading-none text-linen md:text-[3rem]">04</p>
          </div>
          <div className="flex flex-col justify-center px-6 py-10 sm:px-8 md:px-12 md:py-14 lg:col-span-7">
            <Eyebrow>Residential care</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.85rem,5vw,2.9rem)] leading-tight">A stay in Manjeri, where she is not on her own.</h2>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-plum/85">
              A new mother can rest, heal and be looked after the way she deserves — with her baby beside her, and the
              care team close.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-3">
              {residentialParts.map((part) => (
                <li key={part.name} className="rounded-[1.25rem] border border-rose/25 bg-linen px-4 py-5">
                  <p className="font-serif text-[1.25rem] leading-tight">{part.name}</p>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-plum/75">{part.line}</p>
                  <div className="mt-3">
                    <PendingTag>Details pending</PendingTag>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/perinatal-hub/contact">Ask about a stay</Button>
              <Button href="/perinatal-hub/facilities" variant="line">
                Facilities
              </Button>
            </div>
          </div>
        </Reveal>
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
