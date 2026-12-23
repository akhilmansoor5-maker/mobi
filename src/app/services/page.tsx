import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { ParentChrome } from "@/components/ParentChrome";
import { Head, Ledger } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubCare } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Services",
  description: "Pregnancy and maternity care, postnatal care, and mother and baby wellness at Moby.",
  path: "/services",
  siteName: "Moby",
});

export default function ServicesPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.finger} eyebrow="Our Services" title="Care that begins with her.">
        <p>What each service includes is agreed with you, for the mother it is for.</p>
      </CinematicHero>
      <section className="section">
        <div className="wrap">
          <Head eyebrow="Services overview" title="Three areas of maternal care." />
          <Ledger items={hubCare.slice(0, 3).map((item) => ({ name: item.name, text: item.line }))} />
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/perinatal-hub/services">Hub care</Button>
            <Button href="/the-hills/the-retreat" variant="line">
              Residential care at The Hills
            </Button>
          </div>
        </div>
      </section>
    </ParentChrome>
  );
}
