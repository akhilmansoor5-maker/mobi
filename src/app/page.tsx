import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button, TextLink } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { Head, Split, Testimonials } from "@/components/Sections";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

const description =
  "Moby gathers for the mother. The Hills by Moby is a Kerala hilltop wellness retreat. Moby Perinatal Hub is in Manjeri.";

export const metadata: Metadata = {
  title: { absolute: "Moby | The Hills by Moby and the Perinatal Hub" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Moby | The Hills by Moby and the Perinatal Hub",
    description,
    url: "/",
  },
};

const homes = [
  {
    href: "/the-hills",
    photo: media.mist,
    place: "A Moby Wellness Retreat",
    name: site.name,
    text: `${site.positioning}. ${site.tagline}`,
    action: "Enter The Hills",
  },
  {
    href: "/perinatal-hub",
    photo: media.bedTogether,
    place: "Manjeri, Malappuram",
    name: site.hubName,
    text: "The first home of Moby’s care, where a new mother could rest and be looked after.",
    action: "Visit the Hub",
  },
];

export default function ParentPage() {
  return (
    <ParentChrome>
      <CinematicHero
        photo={media.motherHold}
        eyebrow="Moby"
        title="Where a mother finds her village."
        tagline={site.tagline}
        height="tall"
        focus="object-[center_30%]"
      >
        <p>The Hills by Moby, and Moby Perinatal Hub in Manjeri.</p>
        <div className="mt-6">
          <Button href="/contact" variant="linen">
            Enquire
          </Button>
        </div>
      </CinematicHero>

      <section className="section">
        <div className="wrap">
          <Head
            eyebrow="Two homes, one brand"
            title="When a baby is born, a mother is born too."
            lede="The world gathers for the baby. Moby gathers for her."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {homes.map((home, index) => (
              <Reveal key={home.href} delay={index * 0.08} className={index ? "md:mt-20" : ""}>
                <Link href={home.href} className="group block">
                  <div className="arch relative aspect-[3/4] overflow-hidden">
                    <PlaceImage photo={home.photo} className="drift" sizes="(min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="mt-8 flex items-start justify-between gap-6 border-t border-plum/20 pt-6">
                    <div>
                      <Eyebrow>{home.place}</Eyebrow>
                      <h3 className="mt-4 text-[clamp(2rem,3.4vw,3rem)]">{home.name}</h3>
                      <p className="mt-3 max-w-md text-plum/80">{home.text}</p>
                      <span className="label mt-5 inline-block border-b border-gold pb-1">{home.action}</span>
                    </div>
                    <ArrowUpRight className="h-8 w-8 shrink-0 text-sage transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Split eyebrow="About Moby" title="A village, rebuilt around her." photo={media.twoWomen} arch>
        <p>
          Moby is a maternal and baby wellness brand. It began when friends in Malabar noticed that the village around a
          new mother had quietly disappeared, and chose to rebuild it together.
        </p>
        <p>Its purpose is simple: gather for the mother, so she can rest, recover, and rise with company beside her.</p>
        <div className="pt-4">
          <TextLink href="/about">About Us</TextLink>
        </div>
      </Split>

      <Testimonials />
    </ParentChrome>
  );
}
