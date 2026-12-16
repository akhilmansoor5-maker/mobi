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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-black/20" />
      <div
        className={`relative z-10 w-full px-5 md:px-12 lg:px-16 ${
          centered ? "py-14 text-center sm:py-16 md:py-20" : "pb-12 pt-24 sm:pb-14 sm:pt-28"
        }`}
      >
        <div className={centered ? "mx-auto max-w-3xl" : ""}>
          <Eyebrow on="photo" center={centered}>
            {eyebrow}
          </Eyebrow>
          {tagline ? (
            <p className="mt-4 font-serif text-[clamp(1.25rem,3.5vw,2.1rem)] text-linen/90 sm:mt-6">
              {tagline}
            </p>
          ) : null}
          <h1
            className={`text-[clamp(2rem,8vw,4.6rem)] leading-[1.08] text-linen ${
              tagline ? "mt-2 sm:mt-3" : "mt-4 sm:mt-5"
            } ${centered ? "mx-auto" : "max-w-4xl"}`}
          >
            {title}
          </h1>
          {children ? (
            <div className={`mt-5 text-[0.98rem] text-linen sm:mt-6 sm:text-[1.05rem] ${centered ? "mx-auto max-w-xl" : "max-w-xl"}`}>
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
