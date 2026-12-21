import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { FeatureSection } from "@/components/FeatureSection";
import { ParentChrome } from "@/components/ParentChrome";
import { PendingPanel } from "@/components/Pending";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { residentialCare } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site, stays } from "@/lib/site";

export const metadata = pageMeta({
  title: "Residential Care",
  description:
    "Residential care for a new mother and her baby at The Hills by Moby and Moby Perinatal Hub in Manjeri.",
  path: "/residential-care",
  siteName: "Moby",
});

const { mother, baby, daily } = residentialCare;

const dailyTones = ["bg-sage text-linen", "bg-rose text-linen", "bg-plum text-linen"];

export default function ResidentialCarePage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.mist} eyebrow="Residential Care" title="A place to stay, and be looked after.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">{site.promise}</p>
      </CinematicHero>

      {/* Residential care overview */}
      <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow center>Residential care overview</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">She is not on her own.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-plum/85">
            Residential care brings the village back around a new mother — rest, recovery and reassurance, for her and
            her baby. It is held in two places under one brand.
          </p>
        </Reveal>
      </section>

      {/* Stay experience */}
      <section className="px-5 pb-12 sm:px-6 md:px-12 md:pb-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Stay experience</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.7rem)]">Two ways to stay.</h2>
        </Reveal>
        <div className="mx-auto mt-9 grid max-w-[1300px] gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <Link
              href="/the-hills/the-retreat"
              className="lift group relative flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-[1.75rem] text-linen"
            >
              <PlaceImage photo={media.gardens} className="drift" sizes="(min-width: 768px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-sage/90 via-sage/45 to-transparent" aria-hidden="true" />
              <div className="relative z-10 px-6 pb-8 pt-24 md:px-9">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">{site.descriptor}</p>
                <h3 className="mt-3 font-serif text-[clamp(1.7rem,5vw,2.4rem)] leading-tight">The Hills by Moby</h3>
                <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-linen/90">
                  The Gem Collection — {stays.map((stay) => stay.name).join(", ")}. Lengths and rates are confirmed with
                  you directly.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 text-[0.72rem] uppercase tracking-[0.18em]">
                  Retreat experience <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <Link
              href="/perinatal-hub/services#residential-care"
              className="lift group relative flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-[1.75rem] text-linen"
            >
              <PlaceImage photo={media.bedTogether} className="drift" sizes="(min-width: 768px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/45 to-transparent" aria-hidden="true" />
              <div className="relative z-10 px-6 pb-8 pt-24 md:px-9">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">{site.hubPlace}</p>
                <h3 className="mt-3 font-serif text-[clamp(1.7rem,5vw,2.4rem)] leading-tight">Moby Perinatal Hub</h3>
                <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-linen/90">
                  A stay in Manjeri, where she is not on her own. Daily support is agreed with you.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 text-[0.72rem] uppercase tracking-[0.18em]">
                  Residential care at the Hub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <FeatureSection
        id="mother-care"
        index={0}
        eyebrow="Mother care"
        title={mother.title}
        line={mother.line}
        lead={mother.text}
        photo={media.rest}
        verified={mother.verified}
        details={mother.details}
        pendingTitle="Mother care details"
        pendingText="The daily rhythm of her care is agreed with you, and published here once Moby approves it."
      />

      <FeatureSection
        id="baby-care"
        index={1}
        eyebrow="Baby care"
        title={baby.title}
        line={baby.line}
        lead={baby.text}
        photo={media.tinyHand}
        tone="rose"
        reverse
        verified={baby.verified}
        details={baby.details}
        pendingTitle="Baby care details"
        pendingText="What baby care includes is confirmed with you directly, and listed here once Moby approves it."
      />

      {/* Daily support & meals */}
      <section id="daily-support" className="scroll-mt-24 px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Daily support &amp; meals</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">{daily.title}</h2>
          <p className="mt-3 font-serif text-[clamp(1.2rem,3.5vw,1.6rem)] text-rose">{daily.line}</p>
          <p className="mx-auto mt-4 max-w-xl text-[1.02rem] leading-relaxed text-plum/80">
            Each part of her day is kept by its own household team, so nothing is left for her to carry.
          </p>
        </Reveal>

        <ul className="mx-auto mt-10 grid max-w-[1300px] gap-4 md:grid-cols-3">
          {daily.verified.map((item, index) => (
            <li key={item.name}>
              <Reveal delay={index * 0.06} className="h-full">
                <article className={`lift flex h-full min-h-[14rem] flex-col justify-between rounded-[1.5rem] px-6 py-7 ${dailyTones[index]}`}>
                  <p className="font-serif text-[1.35rem] leading-none text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <div className="mt-8">
                    <h3 className="font-serif text-[1.7rem] leading-none">{item.name}</h3>
                    <p className="mt-3 text-[0.98rem] leading-relaxed opacity-90">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-5 max-w-[1300px]">
          {daily.details.length ? (
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {daily.details.map((item) => (
                <li key={item} className="rounded-xl bg-sage/[0.07] px-4 py-3 text-[0.95rem]">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <PendingPanel
              title="Daily routine & menus"
              text="Meal plans and the daily rhythm at each location are published once Moby approves them. These lines describe The Hills; Hub details follow."
            />
          )}
        </div>
      </section>

      {/* Enquiry */}
      <section className="px-4 pb-14 pt-4 sm:px-5 md:px-10 md:pb-20 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-sage px-6 py-12 text-center text-linen sm:rounded-[2rem] md:px-16 md:py-16">
          <Eyebrow on="sage" center>
            Enquiry
          </Eyebrow>
          <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(1.85rem,5vw,3rem)] leading-tight">Ask about a stay.</h2>
          <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-linen/85">
            Tell us when you are expecting, and where you would like to be. We will take it from there.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="linen">
              Enquire about a stay
            </Button>
            <Button href="/the-hills/contact" variant="lineLight">
              Plan your stay at The Hills
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
