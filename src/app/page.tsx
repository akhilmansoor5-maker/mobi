import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { parentNav, site } from "@/lib/site";

const description =
  "Moby gathers for the mother. The Hills by Moby is a Kerala hilltop wellness retreat. Moby Perinatal Hub is in Manjeri.";

const footerItems = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;

const footerElsewhere = [
  { href: "/the-hills", label: "The Hills by Moby" },
  { href: "/perinatal-hub", label: "Moby Perinatal Hub" },
] as const;

export const metadata: Metadata = {
  title: { absolute: "Moby | The Hills by Moby and the Perinatal Hub" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Moby | The Hills by Moby and the Perinatal Hub",
    description,
    url: "/",
  },
};

export default function ParentPage() {
  return (
    <>
      <Navigation
        variant="parent"
        homeHref="/"
        items={parentNav}
        wordmark="Moby"
        cta={{ href: "/contact", label: "Enquire" }}
      />

      <CinematicHero
        photo={media.motherHold}
        eyebrow="Moby"
        tagline={site.tagline}
        title={
          <>
            Where a mother
            <span className="mt-1 block">finds her village.</span>
          </>
        }
        focus="object-[center_30%]"
      >
        <p className="text-[1.05rem] leading-relaxed text-linen/90">
          The Hills by Moby, and Moby Perinatal Hub in Manjeri.
        </p>
        <div className="mt-6 flex justify-center sm:mt-8">
          <Button href="/contact" className="w-full max-w-xs sm:w-auto">
            Enquire
          </Button>
        </div>
      </CinematicHero>

      <section className="px-5 pb-8 pt-10 sm:px-6 md:px-12 md:pb-10 md:pt-14 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(1.85rem,6vw,3.1rem)] leading-tight">
            When a baby is born,
            <span className="mt-1 block text-rose">a mother is born too.</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-12 bg-gold sm:mt-7" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-plum/85 sm:mt-7 sm:text-lg">
            The world gathers for the baby. Moby gathers for her — through two experiences under one brand.
          </p>
        </Reveal>
      </section>

      <section className="px-4 pb-10 sm:px-5 md:px-10 md:pb-14 lg:px-16">
        <div className="mx-auto grid max-w-[1300px] gap-4 sm:gap-5 lg:grid-cols-2">
          <Reveal>
            <Link
              href="/the-hills"
              className="lift group relative flex min-h-[18rem] flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen sm:min-h-[20rem] sm:rounded-[2rem] md:min-h-[24rem]"
            >
              <PlaceImage
                photo={media.mist}
                className="drift transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage/75 via-sage/35 to-transparent" aria-hidden="true" />
              <div className="relative z-10 px-5 pb-7 pt-20 sm:px-7 sm:pb-9 sm:pt-24 md:px-10">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold sm:text-[0.7rem]">
                  A Moby Wellness Retreat
                </p>
                <h3 className="mt-3 text-[clamp(1.7rem,5vw,2.6rem)] leading-tight">The Hills by Moby</h3>
                <p className="mt-3 max-w-sm text-[0.98rem] leading-relaxed text-linen/90 sm:text-[1.02rem]">
                  {site.positioning}. {site.tagline}
                </p>
                <span className="mt-6 inline-flex min-h-10 items-center rounded-full bg-linen px-5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-sage sm:mt-7 sm:px-6 sm:text-[0.7rem]">
                  Enter The Hills
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              href="/perinatal-hub"
              className="lift group relative flex min-h-[18rem] flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen sm:min-h-[20rem] sm:rounded-[2rem] md:min-h-[24rem]"
            >
              <PlaceImage
                photo={media.bedTogether}
                className="drift transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/30 to-transparent" aria-hidden="true" />
              <div className="relative z-10 px-5 pb-7 pt-20 sm:px-7 sm:pb-9 sm:pt-24 md:px-10">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold sm:text-[0.7rem]">
                  Manjeri, Malappuram
                </p>
                <h3 className="mt-3 text-[clamp(1.7rem,5vw,2.6rem)] leading-tight">Moby Perinatal Hub</h3>
                <p className="mt-3 max-w-sm text-[0.98rem] leading-relaxed text-linen/90 sm:text-[1.02rem]">
                  The first home of Moby&apos;s care — where a new mother could rest and be looked after.
                </p>
                <span className="mt-6 inline-flex min-h-10 items-center rounded-full bg-linen px-5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-sage sm:mt-7 sm:px-6 sm:text-[0.7rem]">
                  Visit the Hub
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-12 md:px-12 md:pb-14 lg:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow center>About Moby</Eyebrow>
          <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] leading-tight">A village, rebuilt around her.</h2>
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-2xl space-y-5 text-center text-[1.05rem] leading-relaxed text-plum/85">
          <p>
            Moby is a maternal and baby wellness brand. It began when friends in Malabar noticed that the village
            around a new mother had quietly disappeared — and chose to rebuild it together.
          </p>
          <p>
            Its purpose is simple: gather for the mother, so she can rest, recover, and rise into her new life with
            company beside her.
          </p>
          <p>
            Today that care lives in two experiences —{" "}
            <Link href="/the-hills" className="border-b border-gold text-sage">
              The Hills by Moby
            </Link>{" "}
            and{" "}
            <Link href="/perinatal-hub" className="border-b border-gold text-sage">
              Moby Perinatal Hub
            </Link>{" "}
            in Manjeri — both held under one brand.
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-12 md:px-12 md:pb-14 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Google Reviews</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,3.2vw,2.8rem)]">What mothers say</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-plum/80">
            Live Google Reviews will appear here once the review feed is connected.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-[900px]">
          <div className="rounded-[2rem] border border-dashed border-sage/40 bg-sage/[0.05] px-7 py-14 text-center md:px-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-linen">
              <span className="font-serif text-2xl leading-none text-gold" aria-hidden="true">
                G
              </span>
            </div>
            <p className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Awaiting Google Reviews integration
            </p>
            <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-plum/70">
              No sample ratings or invented quotes are shown. When Moby supplies the Google Business profile, this
              section will display real reviews.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="px-5 py-12 md:px-10 md:py-14 lg:px-16">
        <Reveal>
          <div className="mx-auto flex min-h-[40svh] max-w-[1300px] flex-col items-center justify-center rounded-[2rem] bg-rose px-6 py-16 text-center text-linen md:px-16 md:py-20">
            <span className="h-px w-12 bg-linen/60" aria-hidden="true" />
            <p className="mt-8 max-w-3xl font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] leading-tight">
              {site.promise}
            </p>
            <p className="mt-7 font-serif text-[clamp(1.5rem,2vw,1.8rem)] text-linen/90">
              Because every mother deserves a village.
            </p>
            <div className="mt-10">
              <Button href="/contact" variant="linen">
                Enquire
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer
        items={footerItems}
        elsewhere={footerElsewhere}
        showLogo
        title="Moby"
        detail="The Hills by Moby, and Moby Perinatal Hub in Manjeri."
        homeHref="/"
        closing="A village, rebuilt around her."
      />
    </>
  );
}
