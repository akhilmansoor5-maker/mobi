import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { ParentChrome } from "@/components/ParentChrome";
import { Head, Ledger } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Team",
  description: "The Moby care team.",
  path: "/team",
  siteName: "Moby",
});

export default function TeamPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.motherHold} eyebrow="Our Team" title="Women who came together to care for women.">
        <p>Begun by friends, and carried by people who know her name.</p>
      </CinematicHero>
      <section className="section">
        <div className="wrap">
          <Head eyebrow="Meet the teams" title="Two homes, two circles of care." />
          <Ledger
            items={[
              { name: "The Hills", text: "The team on the hilltop.", href: "/the-hills/our-team" },
              { name: "Perinatal Hub", text: "The team in Manjeri.", href: "/perinatal-hub/team" },
            ]}
          />
          <div className="mt-12">
            <Button href="/contact">Enquire</Button>
          </div>
        </div>
      </section>
    </ParentChrome>
  );
}
