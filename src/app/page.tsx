import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { Reveal } from "@/components/Reveal";
import { ValueFlow } from "@/components/ValueFlow";
import { media } from "@/lib/media";
import { parentNav, site } from "@/lib/site";

const description =
  "Moby gathers for the mother. The Hills by Moby is a Kerala hilltop wellness retreat. Moby Perinatal Hub is in Manjeri.";

const footerItems = [
  { href: "/the-hills", label: "The Hills by Moby" },
  { href: "/the-hills/the-retreat", label: "The Retreat" },
  { href: "/the-hills/contact", label: "Plan your stay" },
] as const;

const footerElsewhere = [
  { href: "/perinatal-hub", label: "Moby Perinatal Hub" },
  { href: "/the-hills/our-story", label: "Our Story" },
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
        cta={{ href: "/the-hills/contact", label: "Plan your stay" }}
      />

      <CinematicHero
        photo={media.motherHold}
        eyebrow="Moby"
        tagline={site.tagline}
        title="Where a mother finds her village."
        focus="object-[center_30%]"
      >
        <p className="text-[1.05rem] leading-relaxed text-linen/90">
          The Hills by Moby, and Moby Perinatal Hub in Manjeri.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/the-hills">The Hills by Moby</Button>
          <Button href="/perinatal-hub" variant="lineLight">
            The Perinatal Hub
          </Button>
        </div>
      </CinematicHero>

      <section className="px-6 py-20 md:px-12 md:py-24 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(2rem,3.6vw,3.1rem)]">When a baby is born, a mother is born too.</h2>
          <p className="mt-6 text-lg leading-relaxed text-plum/85">
            And just as it takes a village to raise a child, it takes a village to raise a mother. The world gathers
            for the baby. Moby gathers for her.
          </p>
        </Reveal>
      </section>

      <section className="px-5 pb-6 md:px-10">
        <Reveal>
          <Link
            href="/the-hills"
            className="lift group relative block overflow-hidden rounded-[2rem] bg-sage px-7 py-14 text-linen md:px-14 md:py-20"
          >
            <span className="pointer-events-none absolute right-10 top-10 hidden h-28 w-28 rounded-full border border-gold/40 md:block" />
            <p className="text-[0.68rem] uppercase tracking-[0.26em] text-gold">A Moby Wellness Retreat</p>
            <h2 className="mt-6 max-w-2xl text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05]">The Hills by Moby</h2>
            <p className="mt-5 max-w-md font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] text-linen/90">{site.tagline}</p>
            <p className="mt-5 max-w-md leading-relaxed text-linen/85">{site.positioning}.</p>
            <span className="mt-10 inline-flex min-h-11 items-center rounded-full bg-linen px-7 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-sage transition group-hover:brightness-95">
              Enter The Hills
            </span>
          </Link>
        </Reveal>
      </section>

      <section className="px-5 pb-20 md:px-10 md:pb-24">
        <Reveal>
          <Link
            href="/perinatal-hub"
            className="lift group block rounded-[2rem] border border-gold/60 px-7 py-10 md:px-12 md:py-12"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.26em] text-rose">Manjeri, Malappuram</p>
                <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,2.7rem)]">Moby Perinatal Hub</h2>
                <p className="mt-4 max-w-xl leading-relaxed text-plum/85">
                  The first Moby. A place where a new mother could rest and be looked after. There was no grand
                  launch; trust travelled from one conversation to the next.
                </p>
              </div>
              <span className="shrink-0 border-b border-gold pb-1 text-[0.7rem] uppercase tracking-[0.18em] text-sage">
                Visit the Hub
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      <ValueFlow eyebrow="What we hold to" title="Four things we keep." />

      <section className="px-5 py-20 md:px-10 md:py-24">
        <Reveal>
          <div className="mx-auto flex min-h-[46svh] max-w-[1300px] flex-col items-center justify-center rounded-[2rem] bg-rose px-6 py-20 text-center text-linen md:px-16">
            <span className="h-px w-12 bg-linen/60" aria-hidden="true" />
            <p className="mt-8 max-w-3xl font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] leading-tight">
              {site.promise}
            </p>
            <p className="mt-7 font-serif text-[clamp(1.5rem,2vw,1.8rem)] text-linen/90">
              Because every mother deserves a village.
            </p>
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
