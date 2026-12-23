import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { GallerySections } from "@/components/PageSections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description: "Photographs and film from The Hills by Moby.",
  path: "/the-hills/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <CinematicHero photo={media.feet} eyebrow="Gallery" title="A quiet record of care.">
        <p>A very small hand, and the smallest rest.</p>
      </CinematicHero>
      <GallerySections />
      <ClosingInvite
        title="The rest is best seen in person."
        text="Write to us and we will tell you what the hill is like this month."
      />
    </>
  );
}
