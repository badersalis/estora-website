import { photos } from "./photos.generated";
import type { Photo } from "./types";

const all = photos as Record<string, Photo[]>;

/** The Bal Harbour photo set kept its original folder name when the listing became a beach house (D-014). */
const FOLDER_ALIAS: Record<string, string> = { "bal-harbour-beach-house": "bal-harbour-sky-residence" };

/** Folder (and Open Graph file) name for a property's photos. */
export function photoFolder(slug: string): string {
  return FOLDER_ALIAS[slug] ?? slug;
}

export function propertyPhotos(slug: string): Photo[] {
  const set = all[photoFolder(slug)];
  if (!set?.length) throw new Error(`No photos for property "${slug}"`);
  return set;
}

export function coverPhoto(slug: string): Photo {
  return propertyPhotos(slug)[0];
}

export function photo(group: string, id: string): Photo {
  const p = all[group]?.find((x) => x.id === id);
  if (!p) throw new Error(`Missing photo ${group}/${id}`);
  return p;
}
