import Image from "next/image";

import { pendingLogos } from "@/lib/site";

/**
 * Approved stacked PNGs. `markHeight` is the height of the arch and figure,
 * above the printed wordmark, so a header can show the mark alone by cropping
 * the supplied file. The artwork is never redrawn or recoloured.
 */
const files = {
  sage: { src: "/logos/logo-sage.png", width: 235, height: 346, markHeight: 256 },
  gold: { src: pendingLogos.allGold ?? "/logos/logo-gold.png", width: 240, height: 353, markHeight: 262 },
  rose: { src: "/logos/logo-rose.png", width: 233, height: 344, markHeight: 255 },
  horizontal: {
    src: pendingLogos.horizontal ?? "/logos/logo-rose.png",
    width: pendingLogos.horizontal ? 640 : 233,
    height: pendingLogos.horizontal ? 200 : 344,
    markHeight: pendingLogos.horizontal ? 200 : 255,
  },
} as const;

const sizes = {
  xs: 2.3,
  sm: 3.2,
  md: 4.5,
  lg: 6.5,
} as const;

export function Logo({
  variant = "sage",
  size = "md",
  crop = false,
  priority = false,
  className = "",
  alt = "The Hills by Moby",
}: {
  variant?: keyof typeof files;
  size?: keyof typeof sizes;
  /** Show only the arch and figure, cropping the wordmark off the supplied file. */
  crop?: boolean;
  priority?: boolean;
  className?: string;
  alt?: string;
}) {
  const file = files[variant];
  const height = sizes[size];

  if (!crop) {
    return (
      <Image
        src={file.src}
        alt={alt}
        width={file.width}
        height={file.height}
        priority={priority}
        className={`self-start ${className}`}
        style={{ height: `${height}rem`, width: "auto", maxWidth: "none", aspectRatio: `${file.width} / ${file.height}` }}
      />
    );
  }

  const scale = height / file.markHeight;

  return (
    <span
      className={`relative block shrink-0 overflow-hidden ${className}`}
      style={{ height: `${height}rem`, width: `${file.width * scale}rem` }}
    >
      <Image
        src={file.src}
        alt={alt}
        width={file.width}
        height={file.height}
        priority={priority}
        className="absolute left-0 top-0"
        style={{ height: `${file.height * scale}rem`, width: `${file.width * scale}rem`, maxWidth: "none" }}
      />
    </span>
  );
}
