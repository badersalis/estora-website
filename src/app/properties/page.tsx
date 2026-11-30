import { properties, typeLabel } from "@/content/site";
import { PropertyFilters, type FilterItem } from "@/components/property/PropertyFilters";
import { ResidenceCard } from "@/components/property/ResidenceCard";
import type { TypeFilter } from "@/lib/filters";
import { CtaBand } from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Properties",
  description:
    "Eight fictional luxury residences in Marbella, Lake Como, the Côte d'Azur, Comporta, Malibu, the Hamptons, Aspen and Miami Beach. Filter by region and type.",
  path: "/properties/",
});

export default function PropertiesPage() {
  const items: FilterItem[] = properties.map((p, i) => ({
    slug: p.slug,
    region: p.region,
    type: p.type,
    // First row is in the first viewport: no reveal, eager images, the first one is the LCP candidate.
    card: <ResidenceCard property={p} delay={(i % 3) * 100} above={i === 0 ? "lcp" : i < 3} />,
  }));
  const typeChips: [TypeFilter, string][] = [
    ["all", "All types"],
    ...[...new Set(properties.map((p) => p.type))].map((t): [TypeFilter, string] => [t, typeLabel[t]]),
  ];
  return (
    <main id="main">
      <section className="container page-top" style={{ paddingTop: 96, paddingBottom: 48 }}>
        <span className="overline accent">The collection</span>
        <div className="section-head" style={{ margin: "16px 0 0" }}>
          <h1 className="display-l">
            Residences of <em>distinction</em>
          </h1>
          <p className="secondary body-l" style={{ maxWidth: "40ch", margin: 0 }}>
            Eight homes, personally selected across the Riviera, the Lakes, the Atlantic coast and the American West. Each one is presented by an advisor
            who knows it well.
          </p>
        </div>
      </section>
      <section className="container" style={{ paddingBottom: "var(--section)" }} aria-labelledby="list-title">
        <h2 className="sr-only" id="list-title">
          Property list
        </h2>
        <PropertyFilters items={items} typeChips={typeChips} />
      </section>
      <CtaBand
        overline="Off-market"
        title={
          <>
            Not every home is <em>listed</em>.
          </>
        }
        lede="Many of our residences change hands privately. Tell us what you are looking for and we will let you know, discreetly."
        cta="Speak with an advisor"
        maxWidth="15ch"
      />
    </main>
  );
}
