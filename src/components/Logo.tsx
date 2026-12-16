import Image from "next/image";

import { pendingLogos } from "@/lib/site";

/**
 * Approved stacked PNGs. The artwork is never redrawn, recoloured, or stretched.
 * Header use shows the complete mark — arch, figure, and wordmark — so nothing
 * is cropped at the bottom.
 */
const files = {
  sage: { src: "/logos/logo-sage.png", width: 235, height: 346 },
  gold: { src: pendingLogos.allGold ?? "/logos/logo-gold.png", width: 240, height: 353 },
  rose: { src: "/logos/logo-rose.png", width: 233, height: 344 },
  horizontal: {
    src: pendingLogos.horizontal ?? "/logos/logo-rose.png",
    width: pendingLogos.horizontal ? 640 : 233,
    height: pendingLogos.horizontal ? 200 : 344,
  },
} as const;

/** Display heights in rem. Full logo (uncropped) sized for the compact linen header. */
const sizes = {
  xs: 2.85,
  sm: 3.35,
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
  /** @deprecated Cropping cuts the wordmark. Prefer the full approved asset. */
  crop?: boolean;
  priority?: boolean;
  className?: string;
  alt?: string;
}) {
  const file = files[variant];
  const height = sizes[size];

  // Always render the complete approved file. `crop` is ignored so the wordmark
  // and baseline are never cut off in the header.
  void crop;

  return (
    <Image
      src={file.src}
      alt={alt}
      width={file.width}
      height={file.height}
      priority={priority}
      className={`block self-center object-contain object-center ${className}`}
      style={{
        height: `${height}rem`,
        width: "auto",
        maxWidth: "none",
        aspectRatio: `${file.width} / ${file.height}`,
      }}
    />
  );
}
