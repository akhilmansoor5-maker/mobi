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
  children,
}: {
  photo: Photo | null;
  eyebrow: string;
  title: string;
  tagline?: string;
  focus?: string;
  align?: "center" | "left";
  children?: React.ReactNode;
}) {
  const centered = align === "center";

  return (
    <section
      className={`relative flex min-h-[68svh] overflow-hidden md:min-h-[74svh] ${
        centered ? "items-center" : "items-end"
      }`}
    >
      <PlaceImage photo={photo} priority sizes="100vw" className={focus} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/45 to-plum/25" />
      <div
        className={`relative z-10 w-full px-6 md:px-12 lg:px-16 ${
          centered ? "py-24 text-center" : "pb-14 pt-28"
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
