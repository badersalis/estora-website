import { describe, expect, it } from "vitest";
import { hasUnknownFilter, parsePropertyParam } from "@/lib/filters";
import { getProperty, properties, reference, related } from "@/content/site";
import { jsonLd } from "@/lib/seo";
import { isActive } from "@/lib/site-nav";

describe("hasUnknownFilter (stale links → empty state)", () => {
  it("is false for no filters and known values", () => {
    expect(hasUnknownFilter("")).toBe(false);
    expect(hasUnknownFilter("?region=us&type=estate")).toBe(false);
  });
  it("is true for values we don't offer", () => {
    expect(hasUnknownFilter("?type=penthouse")).toBe(true);
    expect(hasUnknownFilter("?region=<script>")).toBe(true);
  });
});

describe("parsePropertyParam", () => {
  const slugs = properties.map((p) => p.slug);
  it("accepts only known slugs", () => {
    expect(parsePropertyParam("?property=casa-duna", slugs)).toBe("casa-duna");
    expect(parsePropertyParam("?property=../../etc", slugs)).toBe("");
    expect(parsePropertyParam("", slugs)).toBe("");
  });
});

describe("content helpers", () => {
  it("gives stable references and three related homes, same region first", () => {
    const p = getProperty("villa-lucerna")!;
    expect(reference(p)).toBe("ES-102");
    const r = related(p);
    expect(r).toHaveLength(3);
    expect(r.every((x) => x.region === "europe" && x.slug !== p.slug)).toBe(true);
  });
});

describe("jsonLd", () => {
  it("escapes < so a value can't close the script tag", () => {
    expect(jsonLd({ a: "</script><b>" })).not.toContain("</script>");
  });
});

describe("isActive", () => {
  it("matches the section and its children, with or without a trailing slash", () => {
    expect(isActive("/properties/", "/properties")).toBe(true);
    expect(isActive("/properties/villa-serena", "/properties")).toBe(true);
    expect(isActive("/about", "/properties")).toBe(false);
  });
});
