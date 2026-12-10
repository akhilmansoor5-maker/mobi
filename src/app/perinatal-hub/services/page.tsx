import { Eyebrow } from "@/components/Eyebrow";
import { TextLink } from "@/components/Button";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Care",
  description: `Care at ${site.hubName} in Manjeri begins with the mother.`,
  path: "/perinatal-hub/services",
  siteName: site.hubName,
});

export default function HubCarePage() {
  return (
    <article className="px-6 py-14 md:px-12 md:py-20 lg:px-16">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <Eyebrow>Care</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.4rem,4.5vw,4rem)]">Care that begins with her.</h1>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
            <p>
              Moby Perinatal Hub in Manjeri was opened so a new mother could rest and be looked after. The care was
              begun by women, for women.
            </p>
            <p>A mother is not left to find her way alone.</p>
          </div>
          <div className="mt-8">
            <TextLink href="/perinatal-hub/contact">Write to the Hub</TextLink>
          </div>
        </div>
      </div>
    </article>
  );
}
