"use client";
import { useEffect, useRef, type ReactNode } from "react";
import type { PropertyType, Region } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { applyFilters, hasUnknownFilter, parseFilters, serializeFilters, type Filters, type RegionFilter, type TypeFilter } from "@/lib/filters";
import { revealIn } from "@/lib/reveal";
import { setSearch, useSearch } from "@/lib/use-search";

const REGION_CHIPS: [RegionFilter, string][] = [
  ["all", "All"],
  ["europe", "Europe"],
  ["us", "United States"],
];

export interface FilterItem {
  slug: string;
  region: Region;
  type: PropertyType;
  /** Server-rendered <ResidenceCard>, so the content and photo manifest never ship to the browser. */
  card: ReactNode;
}

/** Filter chips + grid. The static HTML shows all 8 homes; the URL (?region=&type=) is applied after hydration. */
export function PropertyFilters({ items, typeChips }: { items: FilterItem[]; typeChips: [TypeFilter, string][] }) {
  const search = useSearch();
  const filters = parseFilters(search);
  const stale = hasUnknownFilter(search);
  const gridRef = useRef<HTMLDivElement>(null);

  const list = stale ? [] : applyFilters(items, filters);

  useEffect(() => {
    if (gridRef.current) revealIn(gridRef.current);
  }, [search]);

  const update = (next: Filters) => setSearch(serializeFilters(next));

  const chip = (group: "region" | "type", value: string, label: string) => {
    const pressed = !stale && filters[group] === value;
    return (
      <button
        key={value}
        type="button"
        className="chip"
        aria-pressed={pressed}
        onClick={() => update({ ...(stale ? { region: "all", type: "all" } : filters), [group]: value } as Filters)}
      >
        {label}
      </button>
    );
  };

  return (
    <>
      <div className="filters" data-testid="filters">
        <div className="group" role="group" aria-label="Region">
          {REGION_CHIPS.map(([v, t]) => chip("region", v, t))}
        </div>
        <span className="divider" aria-hidden="true" />
        <div className="group" role="group" aria-label="Property type">
          {typeChips.map(([v, t]) => chip("type", v, t))}
        </div>
        <span className="result-count" aria-live="polite" data-testid="result-count">
          {list.length} {list.length === 1 ? "residence" : "residences"}
        </span>
      </div>
      <div className="card-grid" ref={gridRef}>
        {list.length > 0 ? (
          list.map((it) => <div key={it.slug} style={{ display: "contents" }}>{it.card}</div>)
        ) : (
          <div className="empty-state" style={{ gridColumn: "1 / -1" }} data-testid="empty-state">
            <Icon name="home" size={32} />
            <p className="h3">No residences match these filters</p>
            <p className="muted" style={{ margin: 0, maxWidth: "52ch" }}>
              {stale
                ? "This link points to a selection we no longer offer. Clear the filters to see every residence."
                : "Our portfolio changes often. Try another combination, or ask an advisor about homes not yet listed."}
            </p>
            <button type="button" className="btn btn-primary" onClick={() => update({ region: "all", type: "all" })}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
