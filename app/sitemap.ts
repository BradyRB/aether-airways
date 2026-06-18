import type { MetadataRoute } from "next";
import { routeMap } from "@/lib/data";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  return routeMap.map((route) => ({
    url: `${siteUrl}${route.url}`,
    lastModified: new Date("2026-06-18"),
    changeFrequency: route.url === "/" ? "weekly" : "monthly",
    priority: route.priority
  }));
}
