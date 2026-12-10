import { Eyebrow } from "@/components/Eyebrow";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Care team",
  description: `${site.hubName} was begun by friends in Malabar.`,
  path: "/perinatal-hub/team",
  siteName: site.hubName,
});

export default function HubTeamPage() {
  return (
    <article className="px-6 py-14 md:px-12 md:py-20 lg:px-16">
      <div className="mx-auto max-w-[800px]">
        <Eyebrow>Care team</Eyebrow>
        <h1 className="mt-4 text-[clamp(2.4rem,4.5vw,4rem)]">Women who came together to care for women.</h1>
        <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
          <p>The founders were friends in Malabar who simply loved being together.</p>
          <p>
            They knew the care new mothers once received at home, because they had seen it in their sisters, their
            neighbours, and sometimes in their own lives. In Malabar, where women stepping into business is still
            uncommon, they began together.
          </p>
        </div>
      </div>
    </article>
  );
}
