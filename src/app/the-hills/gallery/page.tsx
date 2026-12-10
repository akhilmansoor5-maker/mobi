import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { films } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description: "A quiet gallery for The Hills by Moby. Property photographs are added only when they are of the place itself.",
  path: "/the-hills/gallery",
});

export default function GalleryPage() {
  return (
    <section className="px-6 pb-24 pt-14 md:px-12 md:pt-20 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <Eyebrow>Gallery</Eyebrow>
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="text-[clamp(2.8rem,6vw,5.6rem)] lg:col-span-7">A quiet record of care.</h1>
          <p className="max-w-sm text-[1.05rem] leading-relaxed text-plum lg:col-span-4 lg:col-start-9">
            A very small hand, and the smallest rest.
          </p>
        </div>
        <div className="mt-14">
          <GalleryGrid />
        </div>
        {films.length > 0 ? (
          <div className="mt-16">
            <Eyebrow>Film</Eyebrow>
            <ul className="mt-6 grid gap-4">
              {films.map((film) => (
                <li key={film.src}>
                  <video src={film.src} controls className="w-full rounded-2xl" preload="metadata">
                    <track kind="captions" />
                  </video>
                  <p className="mt-3 text-sm">{film.title}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
