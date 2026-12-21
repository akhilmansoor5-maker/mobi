import type { MetadataRoute } from "next";
import { branches } from "@/lib/content";
import { hillsNav, hubNav, site } from "@/lib/site";

export const dynamic = "force-static";

const parentPaths = [
  "",
  "/about",
  "/services",
  "/residential-care",
  "/facilities",
  "/locations",
  "/team",
  "/gallery",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const branchPaths = branches
    .filter((branch) => branch.published)
    .flatMap((branch) => branch.nav.map((item) => item.href.split("#")[0]));
  const paths = [
    ...parentPaths,
    ...hillsNav.map((item) => item.href),
    ...hubNav.map((item) => item.href),
    ...branchPaths,
  ].map((path) => (path === "/" ? "" : path));
  const unique = [...new Set(paths)];
  const now = new Date();

  return unique.map((path) => ({
    url: path ? `${site.url}${path.endsWith("/") ? path : `${path}/`}` : site.url,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/the-hills" ? 0.9 : 0.7,
  }));
}
