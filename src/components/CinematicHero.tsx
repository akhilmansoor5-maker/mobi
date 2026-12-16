import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import type { Photo } from "@/lib/media";

export function CinematicHero({
  photo,
  eyebrow,
  title,
  tagline,
  focus = "object-center",
  align = "center",
  height = "default",
  tone = "plum",
  children,
}: {
  photo: Photo | null;
  eyebrow: string;
  title: React.ReactNode;
  tagline?: string;
  focus?: string;
  align?: "center" | "left";
  height?: "default" | "tall" | "compact";
  /** @deprecated Sage washes are no longer used on heroes. Kept for call-site compatibility. */
  tone?: "plum" | "sage";
  children?: React.ReactNode;
}) {
  const centered = align === "center";
  void height;
  void tone;

  return (
    <section
      className={`relative flex h-[90svh] min-h-[90svh] overflow-hidden ${
        centered ? "items-center" : "items-end"
      }`}
    >
      <PlaceImage photo={photo} priority sizes="100vw" className={focus} />
      {/* Neutral dark wash only — no green / sage tint on hero images. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-black/15" />
      <div
        className={`relative z-10 w-full px-6 md:px-12 lg:px-16 ${
          centered ? "py-16 text-center md:py-20" : "pb-14 pt-28"
        }`}
      >
        <div className={centered ? "mx-auto max-w-3xl" : ""}>
          <Eyebrow on="photo" center={centered}>
            {eyebrow}
          </Eyebrow>
          {tagline ? (
            <p className="mt-6 font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] text-linen/90">{tagline}</p>
          ) : null}
          <h1
            className={`text-[clamp(2.6rem,5vw,4.6rem)] text-linen ${tagline ? "mt-3" : "mt-5"} ${
              centered ? "mx-auto" : "max-w-4xl"
            }`}
          >
            {title}
          </h1>
          {children ? (
            <div className={`mt-6 text-linen ${centered ? "mx-auto max-w-xl" : "max-w-xl"}`}>{children}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
