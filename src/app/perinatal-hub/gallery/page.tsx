import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { GallerySections } from "@/components/PageSections";
import { media, type GalleryItem } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Gallery",
  description: `Photographs and film from ${site.hubName}.`,
  path: "/perinatal-hub/gallery",
  siteName: site.hubName,
});

const hubGallery: GalleryItem[] = [
  { ...media.tinyHand, category: "Moments" },
  { ...media.finger, category: "Moments" },
  { ...media.feet, category: "Moments" },
  { ...media.twoWomen, category: "Motherhood" },
  { ...media.bedTogether, category: "Motherhood" },
  { ...media.motherWindow, category: "Motherhood" },
];

export default function HubGalleryPage() {
  return (
    <>
      <CinematicHero photo={media.tinyHand} eyebrow="Gallery" title="A quiet record of care.">
        <p>A very small hand, and the care around it.</p>
      </CinematicHero>
      <GallerySections items={hubGallery} />
      <ClosingInvite
        title="Come and see the rest."
        text="Write to the Hub and we will arrange a visit to Manjeri."
        href="/perinatal-hub/contact"
        label="Write to the Hub"
      />
    </>
  );
}
