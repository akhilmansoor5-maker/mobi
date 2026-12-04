import Image from "next/image";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { Logo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/Button";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Story",
  description:
    "The story of Moby: friends in Malabar who rebuilt the village around new mothers, from Moby Perinatal Hub in Manjeri to The Hills.",
  path: "/our-story",
});

export default function OurStoryPage() {
  return (
    <>
      <CinematicHero
        photo={media.mist}
        eyebrow="Our story"
        title="When a baby is born, a mother is born too."
      >
        <p className="text-base leading-relaxed md:text-lg">
          And just as it takes a village to raise a child, it takes a village to raise a mother.
        </p>
      </CinematicHero>

      <article className="px-6 py-24 md:px-12 md:py-32 lg:py-40">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-rose-deep text-[1.12rem] leading-[1.8]">
              For generations, this was how life unfolded. A new mother was never left to find her way alone. There were
              always women around her, hands ready to help, hearts ready to understand, and generations of wisdom quietly
              passed from one woman to another.
            </p>
            <p className="mt-8 text-[1.12rem] leading-[1.8]">
              But somewhere along the way, generations passed, homes changed, families grew smaller, and that village
              slowly began to disappear.
            </p>
            <p className="mt-8 text-[1.12rem] leading-[1.8]">
              The world still gathers to celebrate the baby. Everyone comes to hold the little one, offer blessings and
              welcome a new life.
            </p>
          </Reveal>
        </div>

        <Reveal className="mx-auto my-20 max-w-5xl md:my-28">
          <blockquote className="border-l border-gold pl-6 md:pl-10">
            <p className="font-serif text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[1.08] italic">
              But who gathers around the mother?
            </p>
          </blockquote>
        </Reveal>

        <div className="mx-auto max-w-2xl space-y-8 text-[1.12rem] leading-[1.8]">
          <p>Who holds her when she is exhausted? Who reminds her that she, too, is healing, learning and beginning a whole new life?</p>
          <p>Becoming a mother was never meant to be a journey she had to walk alone.</p>
          <p>And this is the space that Moby intentionally fills. A space created by women, for women.</p>
        </div>
      </article>

      <figure className="relative min-h-[70vh]">
        <Image
          src={media.twoWomen.src}
          alt={media.twoWomen.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </figure>
      <p className="px-6 py-4 text-center text-[0.68rem] uppercase tracking-[0.22em] text-plum-soft md:px-12">
        {media.twoWomen.caption}
      </p>

      <section className="px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow>The friends</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.5rem,4.4vw,4.2rem)]">
              Women who came together to care for women.
            </h2>
            <div className="mt-8 space-y-6 text-[1.08rem] leading-[1.8]">
              <p>
                The founders were friends in Malabar who simply loved being together. They met when they could, then a
                little more often, until meeting daily became their favourite part of the day.
              </p>
              <p>There was chai, there was laughter, and there was always something to talk about.</p>
              <p>They weren’t trying to build anything. They were just women who had found each other.</p>
              <p>Then one day, an idea arrived in the middle of an ordinary conversation.</p>
              <p>
                Their husbands, listening to the stories these women carried, suggested a business built around the care
                new mothers once received at home.
              </p>
              <p>And the women understood at once.</p>
              <p>
                They knew this pain because they had seen it in their sisters, their neighbours, and sometimes in their
                own lives. They knew the need was real because they had lived beside it.
              </p>
              <p>
                In Malabar, where women stepping into business is still an uncommon sight, they chose to make their
                mark. They dared to begin, and they did it together.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <Photo
              photo={media.house}
              frameClassName="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 40vw"
              caption
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-linen-deep px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <Eyebrow>A short history</Eyebrow>
          <ol className="relative mt-14 space-y-20 border-l border-gold pl-8 md:pl-12">
            <li className="relative">
              <span className="absolute -left-[2.4rem] top-3 h-3 w-3 rounded-full bg-sage md:-left-[3.15rem]" aria-hidden="true" />
              <p className="font-serif text-6xl text-sage md:text-7xl">2021</p>
              <h2 className="mt-4 text-4xl">The first Moby</h2>
              <p className="mt-2 text-[0.72rem] uppercase tracking-[0.22em] text-sage">Manjeri</p>
              <div className="mt-6 space-y-5 text-[1.08rem] leading-[1.8]">
                <p>In 2021, in Manjeri, Moby Perinatal Hub opened its doors.</p>
                <p>A place where a new mother could finally rest, heal and be looked after the way she deserves.</p>
                <p>There was no grand launch and no loud campaign.</p>
                <p>They simply cared well, and women noticed.</p>
                <p>
                  One mother told her sister, and the sister told her cousin. Neighbours followed, and so did their
                  friends.
                </p>
                <p>
                  Trust travelled the way it always has in Kerala, from one homely conversation to the next, until a
                  small idea had become a community.
                </p>
              </div>
            </li>
            <li className="relative">
              <span className="absolute -left-[2.4rem] top-3 h-3 w-3 rounded-full bg-rose-deep md:-left-[3.15rem]" aria-hidden="true" />
              <p className="font-serif text-6xl text-rose-deep md:text-7xl">Now</p>
              <h2 className="mt-4 text-4xl">The next chapter</h2>
              <p className="mt-2 text-[0.72rem] uppercase tracking-[0.22em] text-sage">The Hills by Moby</p>
              <div className="mt-6 space-y-5 text-[1.08rem] leading-[1.8]">
                <p>Today, that first Moby has grown steady and strong, like a child raised with love.</p>
                <p>
                  Its founders call it their first baby, and like any mother, they are ready to watch it spread its
                  wings.
                </p>
                <p>
                  Moby is now stepping into its next chapter, reaching more mothers and more families, and welcoming
                  more of those soft, beautiful moments.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <figure className="relative min-h-[64vh]">
        <Image src={media.hero.src} alt={media.hero.alt} fill sizes="100vw" className="object-cover" />
      </figure>

      <section className="bg-sage px-6 py-24 text-linen md:px-12 md:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Logo variant="rose" size="lg" />
          <p className="mt-12 font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.2]">
            Moby is what the village once was, rebuilt by women who refused to let it fade.
          </p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-linen">
            Because every mother who gives so much of herself deserves someone to give back to her.
          </p>
          <div className="mt-12">
            <TextLink href="/the-retreat" light>
              The Retreat
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
