import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description: "Photographs from Moby. Property and video galleries expand when approved assets arrive.",
  path: "/gallery",
  siteName: "Moby",
});

export default function GalleryPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.tinyHand} eyebrow="Gallery" title="Moments we are allowed to share.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Only approved frames. Property photography and video arrive when Moby supplies them.
        </p>
      </CinematicHero>

      <section className="px-6 py-14 md:px-12 lg:px-16">
        <GalleryGrid />
        <Reveal className="mx-auto mt-12 max-w-xl text-center">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Video gallery</p>
          <p className="mt-3 text-plum/75">Awaiting approved film assets.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/the-hills/gallery" variant="line">
              Hills gallery
            </Button>
            <Button href="/perinatal-hub/gallery" variant="line">
              Hub gallery
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
