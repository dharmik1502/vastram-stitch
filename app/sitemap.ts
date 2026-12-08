import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Paths end in "/" to match the static export's URLs (trailingSlash in next.config.mjs).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/products/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions/", priority: 0.3, changeFrequency: "yearly" as const },
  ].map((p) => ({
    url: `${site.url}${p.path === "/" ? "" : p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
