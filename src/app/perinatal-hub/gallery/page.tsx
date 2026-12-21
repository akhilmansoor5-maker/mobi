import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import { VideoGallery } from "@/components/VideoGallery";
import { media, type GalleryItem } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Gallery",
  description: `A gallery kept for photographs of ${site.hubName}.`,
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
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">A very small hand, and the care around it.</p>
      </CinematicHero>

      <section className="px-6 pb-20 pt-20 md:px-12 md:pt-24 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>The frames we keep</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)] lg:whitespace-nowrap">Held, and holding.</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed">
            The small hours of early motherhood. Photographs of the house in Manjeri join them as they are approved.
          </p>
        </Reveal>

        <div className="mx-auto mt-4 max-w-[1300px]">
          <GalleryGrid items={hubGallery} />

          <div className="mt-16 md:mt-20">
            <Reveal className="mx-auto mb-8 max-w-2xl text-center">
              <Eyebrow center>Film</Eyebrow>
            </Reveal>
            <VideoGallery />
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[2rem] bg-rose/15 px-7 py-14 text-center md:px-16 md:py-16">
          <div className="mx-auto max-w-xl">
            <h2 className="text-[clamp(1.7rem,2.8vw,2.4rem)]">Come and see the rest.</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-plum/80">
              Write to the Hub and we will arrange a visit to Manjeri.
            </p>
            <div className="mt-9 flex justify-center">
              <Button href="/perinatal-hub/contact">Write to the Hub</Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
