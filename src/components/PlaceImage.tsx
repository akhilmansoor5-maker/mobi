import Image from "next/image";
import type { Photo } from "@/lib/media";

/**
 * A photograph of Moby, or the same frame left clear until that file exists.
 * The empty frame is a colour field. It does not describe a room that has not been photographed.
 */
export function PlaceImage({
  photo,
  priority = false,
  sizes = "100vw",
  className = "",
  tone = "plum",
}: {
  photo: Photo | null;
  priority?: boolean;
  sizes?: string;
  className?: string;
  tone?: "plum" | "sage";
}) {
  if (!photo) {
    return <div className={`absolute inset-0 ${tone === "sage" ? "bg-sage" : "bg-plum"}`} aria-hidden="true" />;
  }

  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}
