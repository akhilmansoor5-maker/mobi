import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { ParentChrome } from "@/components/ParentChrome";
import { Head, Ledger } from "@/components/Sections";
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
        <p>At Moby Perinatal Hub and The Hills by Moby.</p>
      </CinematicHero>
      <section className="section">
        <div className="wrap">
          <Head eyebrow="At the Hub" title="Four kinds of space in Manjeri." />
          <Ledger
            items={hubFacilities.map((name) => ({ name, text: "See it when you visit.", href: "/perinatal-hub/facilities" }))}
          />
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/perinatal-hub/facilities">Hub facilities</Button>
            <Button href="/the-hills/the-retreat#rooms" variant="line">
              Rooms at The Hills
            </Button>
          </div>
        </div>
      </section>
    </ParentChrome>
  );
}
