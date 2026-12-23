import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubFacilities, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Facilities & Accommodation",
  description: `Spaces at ${site.hubName} and The Hills by Moby.`,
  path: "/facilities",
  siteName: "Moby",
});

export default function FacilitiesPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.palms} eyebrow="Facilities" title="Rooms, dining, and common spaces.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Named areas only. Room counts, amenities, and photographs of the property arrive with Moby.
        </p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>At the Hub</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,3.2vw,2.8rem)]">Four kinds of space in Manjeri.</h2>
        </Reveal>
        <div className="mx-auto mt-10 max-w-[1100px]">
          <SwipeRail
            hint="Swipe spaces"
            desktop={
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {hubFacilities.map((name) => (
                  <li key={name} className="rounded-[1.25rem] border border-sage/20 px-5 py-7 text-center">
                    <h3 className="font-serif text-[1.35rem]">{name}</h3>
                  </li>
                ))}
              </ul>
            }
          >
            {hubFacilities.map((name) => (
              <div
                key={name}
                className="rounded-[1.25rem] border border-sage/20 bg-sage/[0.04] px-5 py-10 text-center"
              >
                <h3 className="font-serif text-[1.35rem]">{name}</h3>
              </div>
            ))}
          </SwipeRail>
        </div>
        <Reveal className="mx-auto mt-14 max-w-xl text-center">
          <p className="text-[1.05rem] text-plum/80">
            The Hills presents floors and suites on the Retreat Experience page — without invented amenities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/perinatal-hub/facilities">Hub facilities</Button>
            <Button href="/the-hills/the-retreat" variant="line">
              Hills retreat
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
