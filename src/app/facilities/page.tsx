import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ParentChrome } from "@/components/ParentChrome";
import { PendingTag } from "@/components/Pending";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { facilityAreas, facilityPhotos, type FacilityArea } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Facilities & Accommodation",
  description: `Rooms and stay options, dining, care and treatment areas, and common facilities at The Hills by Moby and ${site.hubName}.`,
  path: "/facilities",
  siteName: "Moby",
});

const fields = {
  sage: "bg-sage text-linen",
  rose: "bg-rose text-linen",
  plum: "bg-plum text-linen",
  linen: "border border-gold/60 bg-gold/15 text-plum",
} as const;

function FacilitySection({ area, index }: { area: FacilityArea; index: number }) {
  const reverse = index % 2 === 1;
  return (
    <section id={area.id} className="scroll-mt-24 px-5 py-6 sm:px-6 md:px-12 md:py-8 lg:px-16">
      <Reveal className="mx-auto grid max-w-[1300px] gap-4 lg:grid-cols-12 lg:gap-6">
        <div
          className={`relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 sm:min-h-[18rem] md:p-9 lg:col-span-5 lg:min-h-[24rem] ${
            fields[area.tone]
          } ${reverse ? "lg:order-2" : ""}`}
        >
          {area.photo ? (
            <>
              <PlaceImage photo={area.photo} className="drift" sizes="(min-width: 1024px) 42vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/70 to-transparent" aria-hidden="true" />
            </>
          ) : null}
          <div className="relative z-10 flex items-start justify-between gap-4">
            <span className="font-serif text-[2.6rem] leading-none text-gold md:text-[3.2rem]">
              {String(index + 1).padStart(2, "0")}
            </span>
            {!area.photo ? (
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] opacity-70">Photography to come</span>
            ) : null}
          </div>
          <div className="relative z-10">
            <h2 className="text-[clamp(1.8rem,5vw,2.8rem)] leading-tight">{area.name}</h2>
            <p className="mt-2 font-serif text-[clamp(1.15rem,3.5vw,1.45rem)] opacity-90">{area.line}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <article className="flex flex-col rounded-[1.75rem] border border-sage/20 bg-sage/[0.06] px-6 py-7 md:px-8">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-sage">At The Hills by Moby</p>
            <ul className="mt-5 space-y-5">
              {area.hills.map((item) => (
                <li key={item.title}>
                  <h3 className="font-serif text-[1.4rem] leading-tight">{item.title}</h3>
                  <p className="mt-1.5 text-[0.96rem] leading-relaxed text-plum/80">{item.text}</p>
                </li>
              ))}
            </ul>
            <Link href="/the-hills/the-retreat" className="mt-auto pt-6 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sage underline-offset-4 hover:underline">
              Retreat experience
            </Link>
          </article>

          <article className="flex flex-col rounded-[1.75rem] border border-dashed border-rose/35 bg-rose/[0.05] px-6 py-7 md:px-8">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-rose">At the Hub, Manjeri</p>
            {area.hub.length ? (
              <ul className="mt-5 space-y-2">
                {area.hub.map((item) => (
                  <li key={item} className="text-[0.98rem] text-plum/85">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 space-y-3">
                <PendingTag>Details pending</PendingTag>
                <p className="text-[0.95rem] leading-relaxed text-plum/70">
                  Shown to you when you visit, and listed here once Moby confirms them.
                </p>
              </div>
            )}
            <Link href="/perinatal-hub/facilities" className="mt-auto pt-6 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-rose underline-offset-4 hover:underline">
              Hub facilities
            </Link>
          </article>
        </div>
      </Reveal>
    </section>
  );
}

const galleryGrounds = ["bg-sage", "bg-rose/80", "bg-plum", "bg-gold/60", "bg-sage/70", "bg-rose"];

export default function FacilitiesPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.palms} eyebrow="Facilities & Accommodation" title="Rooms, dining, and common spaces.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Where she stays, eats, rests and is cared for — at The Hills and in Manjeri.
        </p>
      </CinematicHero>

      <section className="px-5 pb-4 pt-12 sm:px-6 md:px-12 md:pt-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Four kinds of space</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Everything arranged around her.</h2>
        </Reveal>
        <nav aria-label="Facility areas" className="mx-auto mt-8 flex max-w-[1000px] flex-wrap justify-center gap-2">
          {facilityAreas.map((area) => (
            <Link
              key={area.id}
              href={`#${area.id}`}
              className="rounded-full border border-sage/30 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-sage transition-colors hover:bg-sage hover:text-linen"
            >
              {area.name}
            </Link>
          ))}
          <Link
            href="#gallery"
            className="rounded-full border border-gold/60 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-plum transition-colors hover:bg-gold/30"
          >
            Gallery
          </Link>
        </nav>
      </section>

      {facilityAreas.map((area, index) => (
        <FacilitySection key={area.id} area={area} index={index} />
      ))}

      {/* Facilities gallery */}
      <section id="gallery" className="scroll-mt-24 px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Facilities gallery</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">The spaces, as they are.</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
            Only photographs of the properties themselves appear here — never stand-in interiors.
          </p>
        </Reveal>

        <div className="mx-auto mt-6 max-w-[1300px]">
          {facilityPhotos.length ? (
            <GalleryGrid items={facilityPhotos.map((photo) => ({ ...photo, category: "Spaces" as const }))} />
          ) : (
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {[...facilityAreas, ...facilityAreas.slice(0, 2)].map((area, index) => (
                <li
                  key={`${area.id}-${index}`}
                  className={`relative flex-col justify-between overflow-hidden rounded-[1.25rem] p-4 text-linen md:p-6 ${
                    index === 5 ? "hidden md:flex" : "flex"
                  } ${
                    galleryGrounds[index]
                  } ${index === 0 ? "col-span-2 aspect-[16/9] md:col-span-2 md:row-span-2 md:aspect-auto" : "aspect-square"}`}
                >
                  <span className="h-3 w-3 rotate-45 border border-linen/70" aria-hidden="true" />
                  <div>
                    <p className="font-serif text-[1.1rem] leading-tight md:text-[1.35rem]">{area.name}</p>
                    <p className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] opacity-75">Photograph to come</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="px-4 pb-14 pt-4 sm:px-5 md:px-10 md:pb-20 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-plum px-6 py-12 text-center text-linen sm:rounded-[2rem] md:px-16 md:py-16">
          <Eyebrow on="sage" center>
            Come and see
          </Eyebrow>
          <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(1.85rem,5vw,2.9rem)] leading-tight">
            The rest of it is best seen in person.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="linen">
              Arrange a visit
            </Button>
            <Button href="/locations" variant="lineLight">
              Our locations
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
