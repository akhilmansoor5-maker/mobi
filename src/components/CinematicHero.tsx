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
  tone?: "plum" | "sage";
  children?: React.ReactNode;
}) {
  const centered = align === "center";
  const shell =
    height === "tall"
      ? "min-h-[78svh] md:min-h-[84svh]"
      : height === "compact"
        ? "min-h-[58svh] md:min-h-[64svh]"
        : "min-h-[68svh] md:min-h-[74svh]";
  const wash =
    tone === "sage"
      ? "bg-gradient-to-t from-sage/90 via-sage/55 to-sage/30"
      : "bg-gradient-to-t from-plum/85 via-plum/45 to-plum/25";

  return (
    <section
      className={`relative flex overflow-hidden ${shell} ${
        centered ? "items-center" : "items-end"
      }`}
    >
      <PlaceImage photo={photo} priority sizes="100vw" className={focus} />
      <div className={`pointer-events-none absolute inset-0 ${wash}`} />
      <div
        className={`relative z-10 w-full px-6 md:px-12 lg:px-16 ${
          centered ? "py-20 text-center md:py-24" : "pb-14 pt-28"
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
