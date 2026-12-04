import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/our-story", "/the-retreat", "/experiences", "/gallery", "/contact"];
  const now = new Date();

  return paths.map((path) => ({
    url: path ? `${site.url}${path}` : site.url,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
