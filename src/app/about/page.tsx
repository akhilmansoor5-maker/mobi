import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description: "Moby is a maternal and baby wellness brand — The Hills by Moby and Moby Perinatal Hub.",
  path: "/about",
  siteName: "Moby",
});

export default function AboutPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.twoWomen} eyebrow="About Us" title="A village, rebuilt around her.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Moby gathers for the mother — through two experiences under one brand.
        </p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <Reveal className="mx-auto max-w-2xl space-y-5 text-center text-[1.05rem] leading-relaxed text-plum/85">
          <Eyebrow center>Brand story</Eyebrow>
          <p>
            Moby began when friends in Malabar noticed that the village around a new mother had quietly disappeared —
            and chose to rebuild it together.
          </p>
          <p>
            Its purpose is simple: gather for the mother, so she can rest, recover, and rise into her new life with
            company beside her.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-[1100px] gap-5 md:grid-cols-2">
          <Reveal>
            <Link href="/the-hills" className="lift block rounded-[1.5rem] bg-sage px-7 py-10 text-linen">
              <Eyebrow on="sage">Care philosophy</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.6rem,2.4vw,2.1rem)]">The Hills by Moby</h2>
              <p className="mt-3 text-linen/85">{site.positioning}. {site.promise}</p>
            </Link>
          </Reveal>
          <Reveal delay={0.06}>
            <Link
              href="/perinatal-hub"
              className="lift block rounded-[1.5rem] border border-gold/50 bg-rose/[0.08] px-7 py-10"
            >
              <Eyebrow>Mother &amp; baby wellness</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.6rem,2.4vw,2.1rem)]">Moby Perinatal Hub</h2>
              <p className="mt-3 text-plum/80">The first home of Moby&apos;s care, in Manjeri.</p>
            </Link>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-14 max-w-xl text-center">
          <Eyebrow center>Our approach</Eyebrow>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-plum/85">
            Hospitality, not hospital. Care that begins with her — never rushed, never invented beyond what Moby has
            confirmed.
          </p>
          <div className="mt-8">
            <Button href="/contact">Enquire</Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
