import type { AreaUnit, Property } from "@/content/types";

export function formatPrice(p: Pick<Property, "price" | "currency">): string {
  if (p.price == null) return "Price on request";
  return new Intl.NumberFormat(p.currency === "EUR" ? "en-GB" : "en-US", {
    style: "currency",
    currency: p.currency,
    maximumFractionDigits: 0,
  }).format(p.price);
}

export function formatArea(n: number, unit: AreaUnit): string {
  return unit === "m2" ? `${n.toLocaleString("en-GB")} m²` : `${n.toLocaleString("en-US")} sq ft`;
}
