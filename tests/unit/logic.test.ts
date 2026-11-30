import { describe, expect, it } from "vitest";
import { formatArea, formatPrice } from "@/lib/format";
import { applyFilters, parseFilters, serializeFilters } from "@/lib/filters";
import { firstName, validateEnquiry } from "@/lib/validate";
import { advisors, properties } from "@/content/site";
import { propertyPhotos } from "@/content/photos";

describe("formatPrice / formatArea", () => {
  it("formats euros the British way and dollars the US way", () => {
    expect(formatPrice({ price: 12500000, currency: "EUR" })).toBe("€12,500,000");
    expect(formatPrice({ price: 24500000, currency: "USD" })).toBe("$24,500,000");
  });
  it("shows price on request when there is no price", () => {
    expect(formatPrice({ price: null, currency: "EUR" })).toBe("Price on request");
  });
  it("uses m² in Europe and sq ft in the US", () => {
    expect(formatArea(1150, "m2")).toBe("1,150 m²");
    expect(formatArea(12400, "sqft")).toBe("12,400 sq ft");
  });
});

describe("filters", () => {
  it("parses known values and ignores unknown ones", () => {
    expect(parseFilters("?region=europe&type=villa")).toEqual({ region: "europe", type: "villa" });
    expect(parseFilters("?region=mars&type=penthouse")).toEqual({ region: "all", type: "all" });
  });
  it("serializes only active filters", () => {
    expect(serializeFilters({ region: "all", type: "all" })).toBe("");
    expect(serializeFilters({ region: "us", type: "all" })).toBe("?region=us");
    expect(serializeFilters({ region: "europe", type: "estate" })).toBe("?region=europe&type=estate");
  });
  it("splits the portfolio 4 + 4 by region and filters by type", () => {
    expect(applyFilters(properties, { region: "all", type: "all" })).toHaveLength(8);
    expect(applyFilters(properties, { region: "europe", type: "all" })).toHaveLength(4);
    expect(applyFilters(properties, { region: "us", type: "all" })).toHaveLength(4);
    expect(applyFilters(properties, { region: "all", type: "villa" }).every((p) => p.type === "villa")).toBe(true);
  });
});

describe("validateEnquiry", () => {
  const valid = { name: "Alexandra Moreau", email: "alexandra@example.com", phone: "", interest: "buying", property: "", message: "" };
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });
  it("flags a missing name, a bad email and a missing interest", () => {
    const e = validateEnquiry({ ...valid, name: " ", email: "alex@", interest: "" });
    expect(Object.keys(e).sort()).toEqual(["email", "interest", "name"]);
  });
  it("takes the first name for the success message", () => {
    expect(firstName("  Alexandra Moreau ")).toBe("Alexandra");
  });
});

describe("content", () => {
  it("has 8 properties with unique slugs, 4 in Europe (EUR) and 4 in the US (USD)", () => {
    expect(new Set(properties.map((p) => p.slug)).size).toBe(8);
    for (const p of properties) expect(p.currency).toBe(p.region === "europe" ? "EUR" : "USD");
    expect(properties.filter((p) => p.region === "europe")).toHaveLength(4);
  });
  it("links every property to an advisor and at least 5 photos", () => {
    for (const p of properties) {
      expect(advisors[p.advisorId]).toBeDefined();
      expect(propertyPhotos(p.slug).length).toBeGreaterThanOrEqual(5);
    }
  });
});
