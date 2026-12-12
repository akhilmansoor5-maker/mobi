import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubFacilities, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Facilities",
  description: `${site.hubName} is in ${site.hubPlace}.`,
  path: "/perinatal-hub/facilities",
  siteName: site.hubName,
});

const grounds = ["bg-rose/12 border-rose/35", "bg-gold/25 border-gold/55", "bg-sage/14 border-sage/35", "bg-plum/[0.07] border-plum/20"];

export default function HubFacilitiesPage() {
  return (
    <>
      <CinematicHero photo={media.palms} eyebrow="Manjeri" title={site.hubName}>
        <p className="mx-auto max-w-lg font-serif text-[clamp(1.4rem,2vw,1.8rem)]">{site.hubPlace}</p>
      </CinematicHero>

      <section className="px-6 pb-16 pt-20 md:px-12 md:pt-24 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>The house in Manjeri</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)]">A place to rest, and be looked after.</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed">
            The Hub keeps four kinds of space. Each one is shown to you when you visit.
          </p>
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-[1300px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hubFacilities.map((name, index) => (
            <li key={name} className="h-full">
              <Reveal delay={index * 0.08} className="h-full">
                <article
                  className={`lift group flex h-full min-h-[13rem] flex-col justify-between rounded-[1.5rem] border px-6 py-8 hover:border-gold ${grounds[index]}`}
                >
                  <span
                    aria-hidden="true"
                    className="block h-3.5 w-3.5 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg]"
                  />
                  <h3 className="mt-10 font-serif text-[clamp(1.4rem,2vw,1.8rem)] leading-tight">{name}</h3>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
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
