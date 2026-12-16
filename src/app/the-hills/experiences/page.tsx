import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { ExperienceReel } from "@/components/ExperienceReel";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Experiences",
  description: "MoChef, Atmosphere, Fresh Fabrics, and The Welcome Team at The Hills by Moby.",
  path: "/the-hills/experiences",
});

export default function ExperiencesPage() {
  return (
    <>
      <CinematicHero
        photo={media.motherCarry}
        eyebrow="Experiences"
        title="Four departments. One hill."
        focus="object-[center_35%]"
      >
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          MoChef, Atmosphere, Fresh Fabrics, and The Welcome Team. Care, held in one house.
        </p>
      </CinematicHero>

      <section className="px-6 pb-10 pt-16 md:px-12 md:pt-20 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>How the household is held</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)]">Four departments, one standard of care.</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed">
            Each department keeps one part of her day. Together they are the village she came for.
          </p>
        </Reveal>
      </section>

      <ExperienceReel />

      <section className="px-6 pb-16 pt-10 md:px-12 md:pb-20 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] items-stretch gap-5 lg:grid-cols-12">
          <div className="group relative min-h-[16rem] overflow-hidden rounded-[2rem] lg:col-span-5">
            <PlaceImage photo={media.motherHold} className="drift" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="flex flex-col justify-between gap-8 rounded-[2rem] border border-sage/20 bg-sage/[0.07] px-7 py-10 md:px-10 md:py-12 lg:col-span-7">
            <div>
              <Eyebrow>Our Team</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.8rem,3vw,2.6rem)]">Women who came together to care for women.</h2>
              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-plum/80">
                The Hills is carried by people who know her name. Portraits and credentials are published when Moby
                approves them — until then, meet the circles of care that hold the house.
              </p>
            </div>
            <Link
              href="/the-hills/our-team"
              className="group inline-flex items-center gap-2 self-start border-b border-gold pb-1 text-sm uppercase tracking-[0.18em] text-sage transition-colors hover:text-plum"
            >
              Meet Our Team
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </section>

      <ClosingInvite
        eyebrow="A conversation"
        title="Care begins with a conversation."
        text="When you are ready, we would love to hear what you are hoping for."
      />
    </>
  );
}
