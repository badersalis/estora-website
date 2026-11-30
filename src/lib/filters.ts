import type { Property, PropertyType, Region } from "@/content/types";

export type RegionFilter = Region | "all";
export type TypeFilter = PropertyType | "all";
export interface Filters {
  region: RegionFilter;
  type: TypeFilter;
}

const REGIONS: RegionFilter[] = ["all", "europe", "us"];
const TYPES: TypeFilter[] = ["all", "villa", "estate"];

/** Reads ?region=&type= and falls back to "all" for anything unknown. */
export function parseFilters(search: string | URLSearchParams): Filters {
  const q = typeof search === "string" ? new URLSearchParams(search) : search;
  const region = q.get("region") as RegionFilter | null;
  const type = q.get("type") as TypeFilter | null;
  return {
    region: region && REGIONS.includes(region) ? region : "all",
    type: type && TYPES.includes(type) ? type : "all",
  };
}

/** Returns the query string for the filters ("" when nothing is filtered). */
export function serializeFilters(f: Filters): string {
  const q = new URLSearchParams();
  if (f.region !== "all") q.set("region", f.region);
  if (f.type !== "all") q.set("type", f.type);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function applyFilters<T extends Pick<Property, "region" | "type">>(list: T[], f: Filters): T[] {
  return list.filter((p) => (f.region === "all" || p.region === f.region) && (f.type === "all" || p.type === f.type));
}

/** True when the URL carries a region/type value we don't offer (e.g. an old ?type=penthouse link).
 *  The portfolio then shows its empty state instead of silently showing everything. The raw value is never rendered (T1). */
export function hasUnknownFilter(search: string | URLSearchParams): boolean {
  const q = typeof search === "string" ? new URLSearchParams(search) : search;
  const region = q.get("region");
  const type = q.get("type");
  return (region !== null && !REGIONS.includes(region as RegionFilter)) || (type !== null && !TYPES.includes(type as TypeFilter));
}

/** Matches ?property=<slug> on the contact page against the known slugs only (T1). */
export function parsePropertyParam(search: string | URLSearchParams, slugs: readonly string[]): string {
  const q = typeof search === "string" ? new URLSearchParams(search) : search;
  const v = q.get("property") ?? "";
  return slugs.includes(v) ? v : "";
}
