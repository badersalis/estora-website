import type { Metadata } from "next";
import { absolute } from "@/lib/paths";

export const SITE_NAME = "Estora";
export const DEFAULT_DESCRIPTION =
  "Estora is a fictional boutique agency for exceptional homes in Europe and the United States. A portfolio concept designed & built by bader.salis.";

interface PageMeta {
  title: string;
  description: string;
  /** Route path with trailing slash, e.g. "/about/". */
  path: string;
  /** Open Graph image name in /og/ (without .jpg). */
  og?: string;
  type?: "website" | "article";
}

export function pageMetadata({ title, description, path, og = "site", type = "website" }: PageMeta): Metadata {
  const image = { url: absolute(`/og/${og}.jpg`), width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: { type, siteName: SITE_NAME, title, description, url: absolute(path), locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** JSON-LD is built from constants only, then escaped so no "</script>" can break out (T1). */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
