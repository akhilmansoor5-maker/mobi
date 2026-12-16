import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

export function HomeHero() {
  return (
    <CinematicHero
      photo={media.motherClose}
      eyebrow="The heart of The Hills"
      tagline={site.tagline}
      title={
        <>
          Where a mother
          <span className="mt-1 block">finds her village.</span>
        </>
      }
      focus="object-[center_35%]"
    >
      <p className="text-[1.05rem] leading-relaxed">{site.positioning}.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/the-hills/contact">Plan your stay</Button>
        <Button href="/the-hills/our-story" variant="lineLight">
          Our Story
        </Button>
      </div>
    </CinematicHero>
  );
}
