import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { ExperienceReel } from "@/components/ExperienceReel";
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

      <section className="px-6 pb-14 pt-20 md:px-12 md:pt-24 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Inside the house</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)]">Four departments, one standard of care.</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed">
            Each department keeps one part of her day. Together they are the village she came for.
          </p>
        </Reveal>
      </section>

      <ExperienceReel />
      <ClosingInvite
        eyebrow="A conversation"
        title="Care begins with a conversation."
        text="When you are ready, we would love to hear what you are hoping for."
      />
    </>
  );
}
