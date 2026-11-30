export type Region = "europe" | "us";
export type PropertyType = "villa" | "estate";
export type Currency = "EUR" | "USD";
export type AreaUnit = "m2" | "sqft";

export interface Photo {
  id: string;
  /** Path without width/extension, e.g. /photos/hero/01-dusk-villa-pools */
  base: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
  credit: string;
  url: string;
  blurDataURL: string;
}

export interface Advisor {
  id: string;
  name: string;
  role: string;
  office: string;
  initials: string;
}

export interface Property {
  slug: string;
  name: string;
  region: Region;
  city: string;
  area: string;
  country: string;
  type: PropertyType;
  status: "Exclusive" | "New" | "Under offer" | null;
  /** null = price on request */
  price: number | null;
  currency: Currency;
  beds: number;
  baths: number;
  interior: number;
  plot: number;
  unit: AreaUnit;
  yearBuilt: number;
  renovated?: number;
  featured: boolean;
  advisorId: string;
  summary: string;
  description: string[];
  features: string[];
  location: { summary: string; distances: [label: string, time: string][] };
}
