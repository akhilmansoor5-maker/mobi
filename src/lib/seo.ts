import type { Metadata } from "next";
import { place } from "@/lib/media";
import { site } from "@/lib/site";

const shareImage = place.share
  ? { url: place.share.src, alt: place.share.alt }
  : { url: "/logos/logo-rose.png", alt: "The Hills by Moby" };

function canonicalPath(path: string) {
  if (path === "/" || path === "") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function pageMeta({
  title,
  description,
  path,
  siteName = site.name,
}: {
  title: string;
  description: string;
  path: string;
  siteName?: string;
}): Metadata {
  const full = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: canonicalPath(path) },
    openGraph: {
      title: full,
      description,
      url: canonicalPath(path),
      siteName,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [shareImage.url],
    },
  };
}
