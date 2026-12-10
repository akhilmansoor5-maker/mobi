import { Eyebrow } from "@/components/Eyebrow";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Facilities",
  description: `${site.hubName} is in ${site.hubPlace}.`,
  path: "/perinatal-hub/facilities",
  siteName: site.hubName,
});

export default function HubFacilitiesPage() {
  return (
    <article className="px-6 py-14 md:px-12 md:py-20 lg:px-16">
      <div className="mx-auto max-w-[800px]">
        <Eyebrow>Manjeri</Eyebrow>
        <h1 className="mt-4 text-[clamp(2.4rem,4.5vw,4rem)]">{site.hubName}</h1>
        <p className="font-emotion mt-4 text-[clamp(1.5rem,2.4vw,2rem)] text-rose">{site.hubPlace}</p>
        <p className="mt-6 text-[1.05rem] leading-relaxed">
          In Manjeri, the Hub opened its doors. A place where a new mother could rest and be looked after.
        </p>
      </div>
    </article>
  );
}
