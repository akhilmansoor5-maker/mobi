import Image from "next/image";
import Link from "next/link";
import { CinematicHero } from "@/components/CinematicHero";
import { Button } from "@/components/Button";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Story",
  description:
    "The story of Moby: friends in Malabar who rebuilt the village around new mothers, from Moby Perinatal Hub in Manjeri to The Hills.",
  path: "/the-hills/our-story",
});

export default function OurStoryPage() {
  return (
    <>
      <CinematicHero
        photo={media.twoWomen}
        eyebrow="Our story"
        title="When a baby is born, a mother is born too."
      >
        <p className="max-w-lg text-[1.05rem] leading-relaxed">
          And just as it takes a village to raise a child, it takes a village to raise a mother.
        </p>
      </CinematicHero>

      <article className="px-6 py-12 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1000px] gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 text-[1.05rem] leading-relaxed lg:col-span-7">
            <p>
              For generations, a new mother was never left to find her way alone. There were always women around her,
              and wisdom passed quietly from one woman to another.
            </p>
            <p>
              Homes changed, families grew smaller, and that village began to disappear. The world still gathers for
              the baby.
            </p>
          </div>
          <p className="font-emotion text-[clamp(1.7rem,2.6vw,2.3rem)] leading-snug lg:col-span-5">
            But who gathers around the mother?
          </p>
        </div>
      </article>

      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[420px] lg:min-h-[640px]">
          <Image
            src={media.twoWomen.src}
            alt={media.twoWomen.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_20%]"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-12 md:px-12 lg:py-16">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-sage">The friends</p>
          <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)]">Women who came together to care for women.</h2>
          <div className="mt-5 max-w-xl space-y-3 text-[1.02rem] leading-relaxed">
            <p>
              The founders were friends in Malabar who simply loved being together. There was chai, there was laughter,
              and there was always something to talk about.
            </p>
            <p>
              They weren’t trying to build anything. Then an idea arrived in an ordinary conversation: a business built
              around the care new mothers once received at home.
            </p>
            <p>
              They knew this because they had seen it in their sisters, their neighbours, and sometimes in their own
              lives. In Malabar, they dared to begin, and they did it together.
            </p>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <Link href="/perinatal-hub" className="flex flex-col justify-between bg-linen px-6 py-12 text-plum md:px-12 md:py-16">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-sage">Manjeri</p>
            <h2 className="mt-3 text-[clamp(2rem,3vw,2.8rem)]">Moby Perinatal Hub</h2>
            <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed">
              {site.hubOpenedYear
                ? `In ${site.hubOpenedYear}, in Manjeri, the Hub opened its doors.`
                : "In Manjeri, the Hub opened its doors."}{" "}
              A new mother could rest, and be looked after.
            </p>
          </div>
          <span className="mt-8 text-[0.72rem] uppercase tracking-[0.18em] text-sage">Visit the Hub</span>
        </Link>
        <div className="flex flex-col justify-between bg-sage px-6 py-12 text-linen md:px-12 md:py-16">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">The Hills</p>
            <h2 className="mt-3 text-[clamp(2rem,3vw,2.8rem)]">The next chapter</h2>
            <p className="font-emotion mt-4 max-w-md text-[clamp(1.4rem,2vw,1.7rem)] leading-snug">
              Moby is what the village once was, rebuilt by women who refused to let it fade.
            </p>
          </div>
          <div className="mt-8">
            <Button href="/the-hills/the-retreat" variant="linen">
              The Retreat
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
