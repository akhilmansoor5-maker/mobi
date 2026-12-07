import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description:
    "A visual gallery of motherhood, quiet interiors and the surroundings of The Hills by Moby in Manjeri, Malappuram.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <section className="px-6 pb-24 pt-14 md:px-12 md:pt-20 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <Eyebrow>Gallery</Eyebrow>
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="text-[clamp(2.8rem,6vw,5.6rem)] lg:col-span-7">A quiet record of care.</h1>
          <p className="max-w-sm text-[1.05rem] leading-relaxed text-plum-soft lg:col-span-4 lg:col-start-9">
            Motherhood, landscape, and the feeling of a room at rest. The Hills’ own photographs will take their place
            here.
          </p>
        </div>
        <div className="mt-14">
          <GalleryGrid />
        </div>
      </div>
    </section>
  );
}
