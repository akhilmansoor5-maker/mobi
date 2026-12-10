import type { MetadataRoute } from "next";
import { hillsNav, hubNav, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...hillsNav.map((item) => item.href), ...hubNav.map((item) => item.href)];
  const unique = [...new Set(paths)];
  const now = new Date();

  return unique.map((path) => ({
    url: path ? `${site.url}${path.endsWith("/") ? path : `${path}/`}` : site.url,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/the-hills" ? 0.9 : 0.7,
  }));
}
