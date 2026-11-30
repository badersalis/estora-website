import type { MetadataRoute } from "next";
import { properties } from "@/content/site";
import { absolute } from "@/lib/paths";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30");
  const pages: [string, number][] = [
    ["/", 1],
    ["/properties/", 0.9],
    ["/about/", 0.6],
    ["/contact/", 0.6],
    ["/privacy/", 0.2],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: absolute(path), lastModified, priority })),
    ...properties.map((p) => ({ url: absolute(`/properties/${p.slug}/`), lastModified, priority: 0.8 })),
  ];
}
