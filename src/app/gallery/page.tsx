import { CinematicHero } from "@/components/CinematicHero";
import { GallerySections } from "@/components/PageSections";
import { ParentChrome } from "@/components/ParentChrome";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description: "Photographs and film from Moby.",
  path: "/gallery",
  siteName: "Moby",
});

export default function GalleryPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.tinyHand} eyebrow="Gallery" title="A quiet record of care.">
        <p>A very small hand, and the care around it.</p>
      </CinematicHero>
      <GallerySections />
    </ParentChrome>
  );
}
