import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { VideoGallery } from "@/components/VideoGallery";
import { films, media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description: "Photo and video gallery from Moby — The Hills by Moby and Moby Perinatal Hub in Manjeri.",
  path: "/gallery",
  siteName: "Moby",
});

export default function GalleryPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.tinyHand} eyebrow="Gallery" title="Moments we are allowed to share.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">Photographs and films, kept with care.</p>
      </CinematicHero>

      <nav aria-label="Gallery sections" className="sticky top-16 z-30 border-b border-sage/15 bg-linen/95 backdrop-blur md:top-[4.25rem]">
        <div className="mx-auto flex max-w-[1300px] justify-center gap-8 px-5 py-3">
          <Link href="#photos" className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-sage">
            Photo gallery
          </Link>
          <Link href="#videos" className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-sage">
            Video gallery
          </Link>
        </div>
      </nav>

      {/* Photo gallery */}
      <section id="photos" className="scroll-mt-32 px-5 pb-8 pt-12 sm:px-6 md:px-12 md:pt-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Photo gallery</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Held, and holding.</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
            Small moments first. Photographs of the properties join them as they are approved.
          </p>
        </Reveal>
        <div className="mx-auto max-w-[1300px]">
          <GalleryGrid />
        </div>
      </section>

      {/* Video gallery */}
      <section id="videos" className="scroll-mt-32 px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <div className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-plum/[0.05] px-5 py-10 sm:rounded-[2rem] sm:px-8 md:px-12 md:py-14">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow center>Video gallery</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Moby, in motion.</h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
              {films.length
                ? "Films of Moby, approved for sharing."
                : "Films of the properties and the care appear here once Moby approves them."}
            </p>
          </Reveal>
          <div className="mt-9">
            <VideoGallery />
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 pt-2 sm:px-5 md:px-10 md:pb-20 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-sage px-6 py-12 text-center text-linen sm:rounded-[2rem] md:px-16 md:py-14">
          <h2 className="mx-auto max-w-2xl text-[clamp(1.8rem,5vw,2.6rem)] leading-tight">See each place on its own.</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/the-hills/gallery" variant="linen">
              The Hills gallery
            </Button>
            <Button href="/perinatal-hub/gallery" variant="lineLight">
              Hub gallery
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
