import { CinematicHero } from "@/components/CinematicHero";
import { StorySections } from "@/components/PageSections";
import { ParentChrome } from "@/components/ParentChrome";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description: "Moby is a maternal and baby wellness brand: The Hills by Moby and Moby Perinatal Hub.",
  path: "/about",
  siteName: "Moby",
});

export default function AboutPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.twoWomen} eyebrow="About Us" title="A village, rebuilt around her.">
        <p>Moby gathers for the mother, through two homes under one brand.</p>
      </CinematicHero>
      <StorySections house="hills" />
    </ParentChrome>
  );
}
