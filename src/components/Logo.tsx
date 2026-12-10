import Image from "next/image";

import { pendingLogos } from "@/lib/site";

const files = {
  sage: { src: "/logos/logo-sage.png", width: 235, height: 346 },
  gold: { src: pendingLogos.allGold ?? "/logos/logo-gold.png", width: 240, height: 353 },
  rose: { src: "/logos/logo-rose.png", width: 233, height: 344 },
  horizontal: {
    src: pendingLogos.horizontal ?? "/logos/logo-rose.png",
    width: pendingLogos.horizontal ? 640 : 233,
    height: pendingLogos.horizontal ? 200 : 344,
  },
  mark: {
    src: pendingLogos.favicon ?? "/logos/logo-rose.png",
    width: pendingLogos.favicon ? 128 : 233,
    height: pendingLogos.favicon ? 128 : 344,
  },
} as const;

const sizes = {
  sm: "3.15rem",
  md: "4.15rem",
  lg: "5rem",
} as const;

export function Logo({
  variant = "sage",
  size = "md",
  priority = false,
  className = "",
}: {
  variant?: keyof typeof files;
  size?: keyof typeof sizes;
  priority?: boolean;
  className?: string;
}) {
  const file = files[variant];
  const height = sizes[size];

  return (
    <Image
      src={file.src}
      alt="The Hills by Moby"
      width={file.width}
      height={file.height}
      priority={priority}
      className={className}
      style={{ height, width: "auto" }}
    />
  );
}
