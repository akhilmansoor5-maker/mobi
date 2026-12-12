import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import { films, media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description:
    "A quiet gallery for The Hills by Moby. Property photographs are added only when they are of the place itself.",
  path: "/the-hills/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <CinematicHero photo={media.feet} eyebrow="Gallery" title="A quiet record of care.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">A very small hand, and the smallest rest.</p>
      </CinematicHero>

      <section className="px-6 pb-20 pt-20 md:px-12 md:pt-24 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>The frames we keep</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)] lg:whitespace-nowrap">Held, and holding.</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed">
            Small moments first. The hill, the rooms and the kitchen join them after the first photography at the
            property.
          </p>
        </Reveal>

        <div className="mx-auto mt-4 max-w-[1300px]">
          <GalleryGrid />

          {films.length > 0 ? (
            <div className="mt-20">
              <Reveal className="mx-auto max-w-2xl text-center">
                <Eyebrow center>Film</Eyebrow>
              </Reveal>
              <ul className="mt-8 grid gap-5">
                {films.map((film) => (
                  <li key={film.src}>
                    <video src={film.src} controls className="w-full rounded-[1.25rem]" preload="metadata">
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

      <ClosingInvite
        eyebrow="Come and see"
        title="The rest of it is best seen in person."
        text="Write to us and we will tell you what the hill is like this month."
      />
    </>
  );
}
