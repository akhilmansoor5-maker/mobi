import Image from "next/image";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { media, retreatQualities } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "The Retreat",
  description:
    "Find your quiet at The Hills by Moby, a maternal wellness retreat in Malabar, Kerala — rest, comfort and a village for new mothers.",
  path: "/the-retreat",
});

export default function RetreatPage() {
  return (
    <>
      <CinematicHero
        photo={media.veranda}
        eyebrow="The Hills by Moby"
        title="Find your quiet. Find your village."
      >
        <p className="text-base leading-relaxed md:text-lg">
          A postnatal retreat in Malabar, shaped around the mother who has just begun.
        </p>
      </CinematicHero>

      <section className="px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>The vision</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.5rem,4.4vw,4.2rem)]">
              The next chapter, held by the hills.
            </h2>
          </Reveal>
          <div className="space-y-6 text-[1.08rem] leading-[1.8] lg:col-span-6 lg:col-start-7">
            <p>
              The Hills by Moby is where the story of Moby opens its arms a little wider. The first home of this care
              was Moby Perinatal Hub in Manjeri. This chapter is a retreat: a place to come and stay inside a slower
              kind of attention.
            </p>
            <p>
              The vision is simple, and it is not clinical. Peaceful surroundings. Comfort. Room for motherhood itself —
              for recovery and rest, for personal space, and for the company of people who understand why she is tired.
            </p>
            <p>
              It is meant to feel like being received. Not processed. A village, rebuilt with intention, in the green of
              Malabar.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-linen-deep">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
          <div className="relative min-h-[520px] lg:col-span-5 lg:min-h-full">
            <Image
              src={media.forestBed.src}
              alt={media.forestBed.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <div className="px-6 py-16 md:px-12 lg:col-span-7 lg:px-20 lg:py-24">
            <Eyebrow>What this place is for</Eyebrow>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2">
              {retreatQualities.map((item) => (
                <li key={item.title} className="border-t border-gold/60 pt-5">
                  <h3 className="text-3xl">{item.title}</h3>
                  <p className="mt-3 text-[1.02rem] leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] gap-4 md:grid-cols-2">
          <Photo
            photo={media.linenRoom}
            frameClassName="aspect-[4/5] md:aspect-[4/5]"
            sizes="(max-width: 768px) 100vw, 50vw"
            caption
          />
          <Photo
            photo={media.fanRoom}
            frameClassName="aspect-[4/5]"
            sizes="(max-width: 768px) 100vw, 50vw"
            caption
          />
        </div>
        <Reveal className="mx-auto mt-16 max-w-2xl text-center">
          <p className="font-serif text-3xl italic leading-snug md:text-4xl">
            Rooms, rhythms and the details of care will be shared personally, once they are confirmed.
          </p>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-plum-soft">
            We would rather tell you properly than list what has not yet been set down. Nothing here is a medical claim,
            a package, or a promise of a particular treatment.
          </p>
        </Reveal>
      </section>

      <ClosingInvite
        eyebrow="An enquiry"
        title="If this is the village you have been looking for, begin here."
        text="Tell us a little about you. We will take the conversation from there."
        label="Plan Your Stay"
      />
    </>
  );
}
