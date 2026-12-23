import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { ParentChrome } from "@/components/ParentChrome";
import { Split } from "@/components/Sections";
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
        <p>{site.positioning}.</p>
      </CinematicHero>
      <div className="py-12 md:py-20">
        <Split eyebrow="Stay experience" title={site.name} photo={media.motherCarry} arch>
          <p>The Gem Collection stays, four floors, and suites on the hilltop. Lengths and rates are confirmed with you.</p>
          <div className="pt-4">
            <Button href="/the-hills/the-retreat">Retreat Experience</Button>
          </div>
        </Split>
        <Split eyebrow="Mother and baby care" title={site.hubName} photo={media.bedTogether} reverse>
          <p>Residential care in Manjeri, where a new mother is not left on her own.</p>
          <div className="pt-4">
            <Button href="/perinatal-hub/services#residential">Residential care</Button>
          </div>
        </Split>
      </div>
    </ParentChrome>
  );
}
