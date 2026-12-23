import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import type { Photo } from "@/lib/media";

const heights = {
  tall: "min-h-[100svh]",
  default: "min-h-[78svh]",
  compact: "min-h-[64svh]",
} as const;

/** Full-bleed photograph with the headline anchored low and the supporting copy beside it. */
export function CinematicHero({
  photo,
  eyebrow,
  title,
  tagline,
  focus = "object-center",
  height = "default",
  children,
}: {
  photo: Photo | null;
  eyebrow: string;
  title: React.ReactNode;
  tagline?: string;
  focus?: string;
  height?: keyof typeof heights;
  children?: React.ReactNode;
}) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-plum ${heights[height]}`}>
      <PlaceImage photo={photo} priority sizes="100vw" className={focus} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum via-plum/45 to-plum/5" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-plum/55 to-transparent" />
      <div className="wrap relative z-10 pb-12 pt-32 md:pb-20">
        <Eyebrow on="photo">{eyebrow}</Eyebrow>
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="text-[clamp(2.7rem,7vw,6rem)] leading-[0.98] text-linen [text-wrap:balance] lg:col-span-8">
            {title}
          </h1>
          <div className="max-w-md border-t border-gold/60 pt-5 text-linen lg:col-span-4">
            {tagline ? <p className="mb-3 font-serif text-[1.6rem] leading-tight">{tagline}</p> : null}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
