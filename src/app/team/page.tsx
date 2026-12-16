import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Team",
  description: "The Moby care team. Names and qualifications are published only when approved.",
  path: "/team",
  siteName: "Moby",
});

export default function TeamPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.motherHold} eyebrow="Our Team" title="Women who came together to care for women.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Profiles appear when Moby supplies approved names, portraits, and credentials.
        </p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <Reveal className="mx-auto max-w-[900px] rounded-[2rem] border border-dashed border-sage/35 bg-sage/[0.05] px-7 py-12 text-center">
          <Eyebrow center>Profiles pending approval</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.7rem,2.8vw,2.4rem)]">Doctors, nursing, and hospitality teams</h2>
          <p className="mx-auto mt-4 max-w-lg text-[1.05rem] leading-relaxed text-plum/80">
            No names or qualifications are invented here. Visit The Hills or the Hub for the circles of care already
            described.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/the-hills/our-team">Hills Our Team</Button>
            <Button href="/perinatal-hub/team" variant="line">
              Hub Care Team
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
