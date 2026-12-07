import type { MetadataRoute } from "next";
import { robots } from "@/lib/robots";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [...new Set(["", ...siteConfig.nav.map((n) => n.href), ...robots.map(robot => `/robot/${robot.slug}`)])];

  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
