import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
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
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Verified service areas only. Detail is agreed with you, for the mother it is for.
        </p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Services overview</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,3.2vw,2.8rem)]">Three areas of maternal care.</h2>
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-[1100px] gap-4 md:grid-cols-3">
          {hubCare.slice(0, 3).map((item, index) => (
            <li key={item.name}>
              <Reveal delay={index * 0.06}>
                <article className="h-full rounded-[1.5rem] border border-sage/20 px-6 py-8">
                  <p className="font-serif text-[1.35rem] text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-serif text-[1.5rem] leading-tight">{item.name}</h3>
                  <p className="mt-3 text-plum/80">{item.line}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mx-auto mt-14 max-w-xl text-center">
          <p className="text-[1.05rem] leading-relaxed text-plum/85">
            Full Hub care lives at Moby Perinatal Hub in Manjeri. The Hills holds residential retreat care on the
            hilltop.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/perinatal-hub/services">Hub Care</Button>
            <Button href="/contact" variant="line">
              Service enquiry
            </Button>
          </div>
          <Link href="/the-hills/the-retreat" className="mt-6 inline-block text-sm text-sage underline-offset-4 hover:underline">
            Residential care at The Hills
          </Link>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
