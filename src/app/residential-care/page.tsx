import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Residential Care",
  description: "Residential care at The Hills by Moby and Moby Perinatal Hub.",
  path: "/residential-care",
  siteName: "Moby",
});

export default function ResidentialCarePage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.mist} eyebrow="Residential Care" title="A place to stay, and be looked after.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">{site.positioning}.</p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] gap-5 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[1.5rem] bg-sage px-7 py-10 text-linen">
              <Eyebrow on="sage">Stay experience</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)]">The Hills by Moby</h2>
              <p className="mt-4 text-linen/85">
                Gem Collection stays, four floors, and suites held quietly on the hilltop. Lengths and rates are
                confirmed with you directly.
              </p>
              <div className="mt-8">
                <Button href="/the-hills/the-retreat" variant="linen">
                  Retreat Experience
                </Button>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="h-full rounded-[1.5rem] border border-sage/25 px-7 py-10">
              <Eyebrow>Mother &amp; baby care</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)]">Moby Perinatal Hub</h2>
              <p className="mt-4 text-plum/80">
                Residential care in Manjeri, where a new mother is not left on her own. Daily support is agreed with
                you.
              </p>
              <div className="mt-8">
                <Button href="/perinatal-hub/facilities" variant="line">
                  Hub facilities
                </Button>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-12 max-w-xl text-center">
          <Button href="/contact">Enquire about a stay</Button>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
