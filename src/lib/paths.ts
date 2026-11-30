/** Raw asset URLs (img, srcset, icons) need the GitHub Pages base path; next/link adds it by itself. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://badersalis.github.io/estora-website").replace(/\/$/, "");

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** Absolute URL for canonical, Open Graph, JSON-LD and sitemap entries. */
export function absolute(path: string): string {
  return `${SITE_URL}${path}`;
}
