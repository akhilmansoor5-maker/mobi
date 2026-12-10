import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Gallery",
  description: `A gallery kept for photographs of ${site.hubName}.`,
  path: "/perinatal-hub/gallery",
  siteName: site.hubName,
});

export default function HubGalleryPage() {
  return (
    <section className="px-6 pb-24 pt-14 md:px-12 md:pt-20 lg:px-20">
      <div className="mx-auto max-w-[1100px]">
        <Eyebrow>Gallery</Eyebrow>
        <h1 className="mt-4 max-w-xl text-[clamp(2.4rem,4.5vw,4rem)]">Gallery</h1>
        <div className="mt-10">
          <GalleryGrid items={[]} />
        </div>
      </div>
    </section>
  );
}
