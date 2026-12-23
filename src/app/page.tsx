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
          <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
            {homes.map((home, index) => (
              <Reveal key={home.href} delay={index * 0.08}>
                <Link
                  href={home.href}
                  className="lift group relative flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-[2rem] text-linen md:min-h-[28rem]"
                >
                  <PlaceImage photo={home.photo} className="drift" sizes="(min-width: 768px) 50vw, 100vw" />
                  <span className="absolute inset-0 bg-gradient-to-t from-plum/95 via-plum/55 to-transparent" />
                  <div className="relative px-7 pb-8 pt-24 md:px-10">
                    <Eyebrow on="photo">{home.place}</Eyebrow>
                    <h3 className="mt-3 text-[clamp(1.9rem,3vw,2.6rem)]">{home.name}</h3>
                    <p className="mt-3 max-w-md text-linen/90">{home.text}</p>
                    <span className="label mt-6 inline-flex items-center gap-2 rounded-full bg-linen px-6 py-3 text-plum">
                      {home.action} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Split eyebrow="About Moby" title="A village, rebuilt around her." photo={media.twoWomen}>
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
