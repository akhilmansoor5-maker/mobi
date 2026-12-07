import Image from "next/image";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { media, retreatQualities } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

const cards = [
  { ...retreatQualities[0], image: media.palms },
  { ...retreatQualities[1], image: media.linenRoom },
  { ...retreatQualities[2], image: media.motherWindow },
  { ...retreatQualities[3], image: media.rest },
  { ...retreatQualities[4], image: media.fanRoom },
  { ...retreatQualities[5], image: media.motherHold },
];

export const metadata = pageMeta({
  title: "The Retreat",
  description:
    "Find your quiet at The Hills by Moby, a maternal wellness retreat in Manjeri, Malappuram — rest, comfort and a village for new mothers.",
  path: "/the-retreat",
});

export default function RetreatPage() {
  return (
    <>
      <CinematicHero
        photo={media.forestBed}
        eyebrow="The Hills by Moby"
        title="Find your quiet. Find your village."
      >
        <p className="max-w-lg text-base leading-relaxed md:text-lg">
          A postnatal retreat in Manjeri, shaped around the mother who has just begun.
        </p>
      </CinematicHero>

      <section className="px-6 py-12 md:px-12 lg:px-16 lg:py-14">
        <div className="mx-auto grid max-w-[1100px] items-start gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <Eyebrow>The vision</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,2.8rem)]">The next chapter, held in Manjeri.</h2>
          </Reveal>
          <div className="space-y-4 text-[1.02rem] leading-relaxed md:col-span-7">
            <p>
              The Hills by Moby is where the story of Moby opens its arms a little wider. The first home of this care
              was Moby Perinatal Hub in Manjeri. This chapter is a retreat: a place to come and stay inside a slower
              kind of attention.
            </p>
            <p>
              Peaceful surroundings. Comfort. Room for motherhood itself — for recovery and rest, for personal space,
              and for the company of people who understand why she is tired. It is meant to feel like being received.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-12 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((item) => (
            <article
              key={item.title}
              className="group relative min-h-64 overflow-hidden rounded-3xl"
            >
              <Image
                src={item.image.src}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a2420]/85 via-[#2a2420]/25 to-transparent" />
              <div className="relative flex h-full min-h-64 flex-col justify-end p-6 text-linen">
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-linen/90">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-[1100px] text-sm leading-relaxed text-plum-soft">
          Rooms and the details of a stay are shared in conversation, once they are confirmed. Nothing here is a medical
          claim or a package.
        </p>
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
