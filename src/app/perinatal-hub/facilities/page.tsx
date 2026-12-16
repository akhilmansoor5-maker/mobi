import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { media, type Photo } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubFacilities, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Facilities",
  description: `${site.hubName} is in ${site.hubPlace}.`,
  path: "/perinatal-hub/facilities",
  siteName: site.hubName,
});

const facilityPhotos: Photo[] = [media.bedTogether, media.motherWindow, media.finger, media.palms];

export default function HubFacilitiesPage() {
  return (
    <>
      <CinematicHero photo={media.palms} eyebrow="Manjeri" title={site.hubName} height="compact">
        <p className="mx-auto max-w-lg font-serif text-[clamp(1.4rem,2vw,1.8rem)]">{site.hubPlace}</p>
      </CinematicHero>

      <section className="px-6 pb-14 pt-14 md:px-12 md:pt-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>The house in Manjeri</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,3.4vw,2.9rem)]">A place to rest, and be looked after.</h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed">
            The Hub keeps four kinds of space. Each one is shown to you when you visit.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-[1300px]">
          <SwipeRail
            hint="Swipe facilities"
            desktop={
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {hubFacilities.map((name, index) => (
                  <li key={name} className="h-full">
                    <Reveal delay={index * 0.08} className="h-full">
                      <article className="lift group relative flex aspect-[3/4] h-full flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen">
                        <PlaceImage
                          photo={facilityPhotos[index]}
                          className="drift transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
                          sizes="(min-width: 1024px) 25vw, 50vw"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-sage/90 via-sage/50 to-sage/15"
                          aria-hidden="true"
                        />
                        <div className="relative z-10 px-6 py-7">
                          <p className="font-serif text-[1.25rem] leading-none text-gold">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                          <h3 className="mt-4 font-serif text-[clamp(1.4rem,2vw,1.75rem)] leading-tight">{name}</h3>
                        </div>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            }
          >
            {hubFacilities.map((name, index) => (
              <article
                key={name}
                className="lift group relative flex aspect-[3/4] h-full flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen"
              >
                <PlaceImage
                  photo={facilityPhotos[index]}
                  className="drift transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
                  sizes="85vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-sage/90 via-sage/50 to-sage/15"
                  aria-hidden="true"
                />
                <div className="relative z-10 px-6 py-7">
                  <p className="font-serif text-[1.25rem] leading-none text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-serif text-[clamp(1.4rem,2vw,1.75rem)] leading-tight">{name}</h3>
                </div>
              </article>
            ))}
          </SwipeRail>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-12 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] gap-5 lg:grid-cols-12">
          <div className="group relative min-h-[16rem] overflow-hidden rounded-[2rem] lg:col-span-6">
            <PlaceImage photo={media.bedTogether} className="drift" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center rounded-[2rem] bg-sage px-7 py-12 text-linen md:px-10 lg:col-span-6">
            <Eyebrow on="sage">Visiting</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.7rem,2.6vw,2.3rem)]">Come and see it for yourself.</h2>
            <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-linen/85">
              Write to the Hub and we will arrange a time to walk you through the house in Manjeri.
            </p>
            <div className="mt-8">
              <Button href="/perinatal-hub/contact" variant="linen">
                Write to the Hub
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
