import Image from "next/image";
import type { Photo as PhotoType } from "@/lib/media";

export function Photo({
  photo,
  className = "",
  frameClassName = "",
  sizes,
  priority = false,
  caption = false,
}: {
  photo: PhotoType;
  className?: string;
  frameClassName?: string;
  sizes: string;
  priority?: boolean;
  caption?: boolean;
}) {
  return (
    <figure className={`group h-full ${className}`}>
      <div className={`relative h-full overflow-hidden rounded-xl ${frameClassName}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      {caption && photo.caption ? (
        <figcaption className="mt-3 text-[0.68rem] uppercase tracking-[0.22em] text-plum-soft">
          {photo.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
