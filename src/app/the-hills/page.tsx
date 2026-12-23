import { Button, TextLink } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { ArchCards, Head, PhotoBand, Split, Stays, Testimonials } from "@/components/Sections";
import { media } from "@/lib/media";
import { departments, site } from "@/lib/site";

const photos = [media.motherWindow, media.rest, media.bedTogether, media.motherHold];

export default function HomePage() {
  return (
    <>
      <CinematicHero
        photo={media.motherClose}
        eyebrow="The heart of The Hills"
        title="Where a mother finds her village."
        tagline={site.tagline}
        height="tall"
        focus="object-[center_30%]"
      >
        <p>{site.positioning}.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/the-hills/contact" variant="linen">
            Plan your stay
          </Button>
          <Button href="/the-hills/our-story" variant="lineLight">
            Our Story
          </Button>
        </div>
      </CinematicHero>

      <div className="pt-12 md:pt-24">
        <Split eyebrow="About Moby" title="When a baby is born, a mother is born too." photo={media.motherHold} arch>
          <p>
            Everyone gathers for the baby. Moby gathers for her: a village of rest, care and company, begun by women in
            Malabar.
          </p>
          <p>
            The Hills holds the prasavaraksha tradition as hospitality, warm and never rushed, with medical care quietly
            close by.
          </p>
          <div className="pt-4">
            <TextLink href="/the-hills/our-story">Our Story</TextLink>
          </div>
        </Split>
      </div>

      <section className="section">
        <div className="wrap">
          <Head
            eyebrow="Service highlights"
            title="Four departments. One hill."
            lede="Each department keeps one part of her day. Together they are the village she came for."
          />
          <ArchCards
            items={departments.map((item, index) => ({
              name: item.name,
              text: item.line,
              photo: photos[index],
              href: "/the-hills/experiences",
            }))}
          />
        </div>
      </section>

      <Stays href="/the-hills/the-retreat" />

      <Testimonials />

      <PhotoBand photo={media.mist} line="She gives so much of herself. It’s time someone gave back to her." />

      <ClosingInvite
        title="The village is waiting on the hilltop."
        text="Tell us when you are due, and we will plan the stay around her."
      />
    </>
  );
}
