import { ClosingInvite } from "@/components/ClosingInvite";
import { ExperienceReel } from "@/components/ExperienceReel";
import { Eyebrow } from "@/components/Eyebrow";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Experiences",
  description: "MoChef, Atmosphere, Fresh Fabrics, and The Welcome Team at The Hills by Moby.",
  path: "/the-hills/experiences",
});

export default function ExperiencesPage() {
  return (
    <>
      <section className="bg-linen px-6 py-12 md:px-14 md:py-16">
        <div className="mx-auto max-w-[1000px]">
          <Eyebrow>Experiences</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)]">Four departments. One hill.</h1>
        </div>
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
