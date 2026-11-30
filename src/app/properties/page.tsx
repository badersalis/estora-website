import { properties } from "@/content/site";
import { PropertyFilters } from "@/components/property/PropertyFilters";
import { CtaBand } from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Properties",
  description:
    "Eight fictional luxury residences in Marbella, Lake Como, the Côte d'Azur, Comporta, Malibu, the Hamptons, Aspen and Miami Beach. Filter by region and type.",
  path: "/properties/",
});

export default function PropertiesPage() {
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
        <PropertyFilters properties={properties} />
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
