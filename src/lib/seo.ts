import type { Metadata } from "next";
import { site } from "@/lib/site";

const shareImage = {
  url: "/images/window-mother.jpg",
  alt: "A mother holding her baby beside a sunlit window",
};

export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [shareImage.url],
    },
  };
}
