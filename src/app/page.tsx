import Image from "next/image";
import { Button, TextLink } from "@/components/Button";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { HomeHero } from "@/components/HomeHero";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Statement } from "@/components/Statement";
import { media, pillars } from "@/lib/media";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20 lg:py-40">
        <div className="mx-auto grid max-w-[1600px] items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5 lg:pb-8">
            <Eyebrow>The heart of Moby</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.7rem,5vw,4.8rem)]">
              When a baby is born, a mother is born too.
            </h2>
            <div className="mt-8 max-w-md space-y-5 text-[1.05rem] leading-relaxed text-plum">
              <p>Everyone gathers to welcome the baby. But who gathers around the mother?</p>
              <p>
                At Moby, we believe that every mother deserves the same love, attention and care she gives so freely.
              </p>
              <p>
                We are bringing back the village, creating a space where mothers are supported, celebrated and cared for.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <Photo
              photo={media.motherWindow}
              frameClassName="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 46vw"
              caption
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-linen-deep">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
          <div className="relative min-h-[460px] lg:col-span-7 lg:min-h-[720px]">
            <Image
              src={media.twoWomen.src}
              alt={media.twoWomen.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <Reveal className="flex flex-col justify-center px-6 py-16 md:px-12 lg:col-span-5 lg:px-16 lg:py-24">
            <Eyebrow>Our beginning</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.6rem,4.4vw,4.2rem)]">
              Born from friendship. Built around motherhood.
            </h2>
            <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed">
              <p>
                What began as ordinary conversations between a group of friends in Malabar became something much bigger.
              </p>
              <p>A shared understanding that mothers deserve more.</p>
              <p>
                A belief that the care once offered by families and generations of women should never disappear.
              </p>
            </div>
            <div className="mt-10">
              <TextLink href="/our-story">Discover Our Story</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grid lg:min-h-[82vh] lg:grid-cols-2">
        <div className="relative min-h-[56vh] lg:min-h-full">
          <Image
            src={media.veranda.src}
            alt={media.veranda.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_35%]"
          />
        </div>
        <div className="flex items-center bg-linen px-6 py-16 md:px-14 lg:px-16 xl:px-20">
          <Reveal>
            <Eyebrow>A place to belong</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.6rem,4.6vw,4.4rem)]">
              Your time to pause. Your space to heal.
            </h2>
            <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed">
              <p>
                The Hills by Moby is the next chapter of a care that began among friends in Malabar and found its first
                home in Manjeri.
              </p>
              <p>
                It is a retreat shaped around mothers: peaceful surroundings, the comfort of being looked after, and the
                warmth of meaningful company. A place for rest, and for the feeling of a village gathering again.
              </p>
            </div>
            <div className="mt-10">
              <Button href="/the-retreat" variant="sage">
                Explore The Retreat
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="max-w-2xl">
            <Eyebrow>The Moby experience</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.6rem,4.6vw,4.4rem)]">Four ways of being held.</h2>
          </Reveal>
          <div className="mt-14 border-b border-gold/50">
            {pillars.map((item, index) => (
              <Reveal key={item.n} delay={index * 0.05}>
                <article className="grid items-center gap-6 border-t border-gold/50 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                  <p className="font-serif text-5xl text-rose-deep md:col-span-2">{item.n}</p>
                  <h3 className="text-4xl md:col-span-3 md:text-5xl">{item.title}</h3>
                  <p className="text-[1.05rem] leading-relaxed md:col-span-4">{item.text}</p>
                  <Photo
                    photo={item.image}
                    className="md:col-span-3"
                    frameClassName="aspect-[4/3]"
                    sizes="(max-width: 768px) 100vw, 22vw"
                  />
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-plum-soft">
            These are the philosophies of care at Moby, not claims of particular treatments.
          </p>
        </div>
      </section>

      <Statement />

      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <Eyebrow>Gallery</Eyebrow>
              <h2 className="mt-6 max-w-xl text-[clamp(2.6rem,4.6vw,4.4rem)]">
                Light, rest, and the people we gather for.
              </h2>
            </Reveal>
            <TextLink href="/gallery">Explore Our Gallery</TextLink>
          </div>
          <div className="mt-12 grid grid-cols-2 items-start gap-3 md:grid-cols-4 md:gap-4">
            <Photo
              photo={media.motherClose}
              className="col-span-2"
              frameClassName="aspect-[4/5] md:aspect-[5/4]"
              sizes="(max-width: 768px) 100vw, 50vw"
              caption
            />
            <Photo photo={media.mist} frameClassName="aspect-square" sizes="25vw" caption />
            <Photo photo={media.linenRoom} frameClassName="aspect-[3/4]" sizes="25vw" caption />
            <Photo photo={media.forestBed} frameClassName="aspect-[3/4]" sizes="25vw" caption />
            <Photo
              photo={media.palms}
              className="col-span-2"
              frameClassName="aspect-[16/10]"
              sizes="50vw"
              caption
            />
            <Photo photo={media.tinyHand} frameClassName="aspect-square" sizes="25vw" caption />
          </div>
        </div>
      </section>

      <section className="bg-linen-deep">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 py-24 md:px-12 lg:grid-cols-12 lg:px-20 lg:py-32">
          <Reveal className="lg:col-span-5">
            <Photo
              photo={media.house}
              frameClassName="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 40vw"
              caption
            />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <Eyebrow>The women of Moby</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.6rem,4.6vw,4.4rem)]">
              Women who came together to care for women.
            </h2>
            <div className="mt-8 max-w-lg space-y-5 text-[1.05rem] leading-relaxed">
              <p>
                Moby was founded by a circle of friends in Malabar. They were not setting out to build a brand. They had
                seen what new mothers were carrying — in their sisters, their neighbours, and sometimes in their own
                lives — and they chose to answer it together.
              </p>
              <p>The point does not need a list of names. A group of women decided the village should not disappear.</p>
            </div>
            <div className="mt-10">
              <TextLink href="/our-story">Meet Our Story</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingInvite
        title="Your journey into motherhood deserves a beautiful beginning."
        text="Come find your village at Moby."
      />
    </>
  );
}
