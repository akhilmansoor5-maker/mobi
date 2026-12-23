import Image from "next/image";

import { pendingLogos } from "@/lib/site";

/**
 * Approved stacked PNGs. Artwork is never redrawn or stretched.
 * `crop` / lockup mode shows only the arch and figure; wordmark text is set in HTML beside it.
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

/** Mark display heights in rem (arch + figure only when cropped). */
const sizes = {
  xs: 2.6,
  sm: 3.1,
  md: 4.2,
  lg: 5.5,
} as const;

function Mark({
  variant,
  size,
  crop,
  priority,
  className,
  alt,
}: {
  variant: keyof typeof files;
  size: keyof typeof sizes;
  crop: boolean;
  priority: boolean;
  className: string;
  alt: string;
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
        className="absolute left-0 top-0 max-w-none"
        style={{
          height: `${file.height * scale}rem`,
          width: `${file.width * scale}rem`,
        }}
      />
    </span>
  );
}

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
  /** Show only the arch and figure, cropping the printed wordmark. */
  crop?: boolean;
  priority?: boolean;
  className?: string;
  alt?: string;
}) {
  return (
    <Mark variant={variant} size={size} crop={crop} priority={priority} className={className} alt={alt} />
  );
}

/**
 * Horizontal header lockup: cropped mark + HTML wordmark beside it for readable scale.
 */
export function LogoLockup({
  variant = "rose",
  size = "sm",
  priority = false,
  title = "Moby",
  subtitle,
  light = false,
  className = "",
}: {
  variant?: keyof typeof files;
  size?: keyof typeof sizes;
  priority?: boolean;
  title?: string;
  subtitle?: string;
  /** Linen wordmark, for dark grounds. */
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex max-w-full items-center gap-2 sm:gap-3 ${className}`}>
      <Mark variant={variant} size={size} crop priority={priority} className="" alt="" />
      <span className="flex min-w-0 flex-col justify-center leading-none">
        {subtitle ? (
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-sage sm:text-[0.82rem]">
            {subtitle}
          </span>
        ) : null}
        <span
          className={`font-serif font-semibold uppercase tracking-[0.06em] ${light ? "text-linen" : "text-plum"} ${
            subtitle ? "mt-1 text-[1.05rem] sm:text-[1.2rem]" : "text-[1.2rem] leading-none sm:text-[1.55rem]"
          }`}
        >
          {title}
        </span>
      </span>
    </span>
  );
}
