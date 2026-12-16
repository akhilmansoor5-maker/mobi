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
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
        <Button href="/the-hills/contact" className="w-full max-w-xs sm:w-auto">
          Plan your stay
        </Button>
        <Button href="/the-hills/our-story" variant="lineLight" className="w-full max-w-xs sm:w-auto">
          Our Story
        </Button>
      </div>
    </CinematicHero>
  );
}
