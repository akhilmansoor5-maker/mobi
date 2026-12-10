import type { Metadata } from "next";
import Image from "next/image";
import { Button, TextLink } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { media } from "@/lib/media";
import { parentNav, site } from "@/lib/site";

const description =
  "Moby gathers for the mother. The Hills by Moby is a Kerala hilltop wellness retreat. Moby Perinatal Hub is in Manjeri.";

const footerItems = [
  { href: "/the-hills", label: "The Hills" },
  { href: "/the-hills/our-story", label: "Our Story" },
  { href: "/the-hills/the-retreat", label: "The Retreat" },
  { href: "/the-hills/experiences", label: "Experiences" },
  { href: "/the-hills/contact", label: "Contact" },
  { href: "/perinatal-hub", label: "Perinatal Hub" },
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
        descriptor=""
        cta={{ href: "/the-hills", label: "Enter The Hills" }}
      />

      <section className="relative flex min-h-[92svh] items-end">
        <Image
          src={media.motherHold.src}
          alt={media.motherHold.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/30 to-plum/10" />
        <div className="relative z-10 w-full px-5 pb-8 pt-28 md:px-12 md:pb-14">
          <article className="w-full max-w-xl rounded-3xl bg-linen px-6 py-8 text-plum md:px-10 md:py-10">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-sage">The Hills by Moby</p>
            <p className="font-emotion mt-4 text-[clamp(1.6rem,2.4vw,2.1rem)] text-rose">{site.tagline}</p>
            <h1 className="mt-3 text-[clamp(2.5rem,5vw,4.2rem)]">Where a mother finds her village.</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed">{site.positioning}.</p>
            <div className="mt-8">
              <Button href="/the-hills">Enter The Hills</Button>
            </div>
          </article>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1000px] items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-sage">Moby Perinatal Hub</p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)]">The first Moby, in Manjeri.</h2>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed">
              In Manjeri, Moby Perinatal Hub opened its doors. A place where a new mother could rest and be looked
              after. There was no grand launch. Trust travelled from one conversation to the next.
            </p>
          </div>
          <div className="md:col-span-5">
            <Button href="/perinatal-hub" variant="line">
              Visit the Hub
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-sage/15 px-6 py-14 md:px-12">
        <div className="mx-auto max-w-[1000px]">
          <p className="font-emotion text-[clamp(1.6rem,2.6vw,2.2rem)] text-rose">{site.promise}</p>
          <h2 className="mt-4 text-[clamp(2rem,3.4vw,2.8rem)]">Begun by friends in Malabar.</h2>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed">
            The founders were friends in Malabar. The Hub in Manjeri was the first chapter. The Hills is the next.
          </p>
          <div className="mt-6">
            <TextLink href="/the-hills/our-story">Read the story</TextLink>
          </div>
        </div>
      </section>

      <Footer
        items={footerItems}
        showLogo
        title="Moby"
        descriptor=""
        detail="The Hills by Moby, and Moby Perinatal Hub in Manjeri."
        homeHref="/"
        closing=""
      />
    </>
  );
}
