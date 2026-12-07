import Image from "next/image";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/Button";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Story",
  description:
    "The story of Moby: friends in Manjeri who rebuilt the village around new mothers, from Moby Perinatal Hub to The Hills.",
  path: "/our-story",
});

export default function OurStoryPage() {
  return (
    <>
      <CinematicHero
        photo={media.motherHold}
        eyebrow="Our story"
        title="When a baby is born, a mother is born too."
      >
        <p className="text-base leading-relaxed md:text-lg">
          And just as it takes a village to raise a child, it takes a village to raise a mother.
        </p>
      </CinematicHero>

      <article className="px-6 py-12 md:px-12 md:py-16 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-[1.05rem] leading-relaxed lg:col-span-7">
            <p>
              For generations, this was how life unfolded. A new mother was never left to find her way alone. There were
              always women around her, hands ready to help, hearts ready to understand, and generations of wisdom quietly
              passed from one woman to another.
            </p>
            <p>
              But somewhere along the way, generations passed, homes changed, families grew smaller, and that village
              slowly began to disappear.
            </p>
            <p>
              The world still gathers to celebrate the baby. Everyone comes to hold the little one, offer blessings and
              welcome a new life.
            </p>
          </div>
          <blockquote className="border-l border-gold pl-6 lg:col-span-5">
            <p className="text-[clamp(1.7rem,2.6vw,2.3rem)] leading-snug">But who gathers around the mother?</p>
          </blockquote>
        </div>
        <div className="mx-auto mt-8 max-w-[1100px] space-y-5 text-[1.05rem] leading-relaxed">
          <p>Who holds her when she is exhausted? Who reminds her that she, too, is healing, learning and beginning a whole new life?</p>
          <p>Becoming a mother was never meant to be a journey she had to walk alone.</p>
          <p>And this is the space that Moby intentionally fills. A space created by women, for women.</p>
        </div>
      </article>

      <section className="px-6 pb-12 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 lg:grid-cols-12">
          <div className="relative h-72 overflow-hidden rounded-3xl lg:col-span-5 lg:h-[420px]">
            <Image
              src={media.twoWomen.src}
              alt={media.twoWomen.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <Reveal className="lg:col-span-7">
            <Eyebrow>The friends</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,2.8rem)]">Women who came together to care for women.</h2>
            <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed">
              <p>
                The founders were friends in Manjeri who simply loved being together. They met when they could, then a
                little more often, until meeting daily became their favourite part of the day.
              </p>
              <p>There was chai, there was laughter, and there was always something to talk about.</p>
              <p>They weren’t trying to build anything. They were just women who had found each other.</p>
              <p>Then one day, an idea arrived in the middle of an ordinary conversation.</p>
              <p>
                Their husbands, listening to the stories these women carried, suggested a business built around the care
                new mothers once received at home. And the women understood at once.
              </p>
              <p>
                They knew this pain because they had seen it in their sisters, their neighbours, and sometimes in their
                own lives. In Manjeri, where women stepping into business is still an uncommon sight, they chose to make
                their mark. They dared to begin, and they did it together.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-linen-deep px-6 py-12 md:px-12 lg:px-16 lg:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-2">
          <article className="rounded-3xl bg-linen p-7 md:p-8">
            <p className="text-sm tracking-[0.16em] text-sage">2021 · Manjeri</p>
            <h2 className="mt-3 text-3xl">The first Moby</h2>
            <div className="mt-4 space-y-3 text-[1.02rem] leading-relaxed">
              <p>In 2021, in Manjeri, Moby Perinatal Hub opened its doors.</p>
              <p>A place where a new mother could finally rest, heal and be looked after the way she deserves.</p>
              <p>There was no grand launch and no loud campaign. They simply cared well, and women noticed.</p>
              <p>
                One mother told her sister, and the sister told her cousin. Trust travelled the way it always has in
                Kerala, from one homely conversation to the next.
              </p>
            </div>
          </article>
          <article className="rounded-3xl bg-linen p-7 md:p-8">
            <p className="text-sm tracking-[0.16em] text-rose-deep">Now · The Hills</p>
            <h2 className="mt-3 text-3xl">The next chapter</h2>
            <div className="mt-4 space-y-3 text-[1.02rem] leading-relaxed">
              <p>Today, that first Moby has grown steady and strong, like a child raised with love.</p>
              <p>
                Its founders call it their first baby, and like any mother, they are ready to watch it spread its wings.
              </p>
              <p>
                Moby is now stepping into its next chapter, reaching more mothers and more families, and welcoming more
                of those soft, beautiful moments.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="relative min-h-72">
          <Image
            src={media.veranda.src}
            alt={media.veranda.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-rose-deep px-6 py-12 text-linen md:px-12">
          <p className="text-[clamp(1.7rem,2.8vw,2.4rem)] leading-snug">
            Moby is what the village once was, rebuilt by women who refused to let it fade.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-linen/90">
            Because every mother who gives so much of herself deserves someone to give back to her.
          </p>
          <div className="mt-8">
            <TextLink href="/the-retreat" light>
              The Retreat
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
