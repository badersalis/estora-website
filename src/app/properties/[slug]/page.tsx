import Link from "next/link";
import { notFound } from "next/navigation";
import { advisors, getProperty, properties, reference, related, typeLabel } from "@/content/site";
import { photoFolder, propertyPhotos } from "@/content/photos";
import type { Property } from "@/content/types";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Gallery } from "@/components/property/Gallery";
import { ResidenceCard } from "@/components/property/ResidenceCard";
import { CtaBand } from "@/components/CtaBand";
import { formatArea, formatPrice } from "@/lib/format";
import { absolute } from "@/lib/paths";
import { jsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/[slug]">) {
  const p = getProperty((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name}, ${p.city}`,
    description: `${p.summary} ${formatPrice(p)}. ${p.beds} bedrooms, ${p.baths} bathrooms. A fictional listing in a portfolio concept.`,
    path: `/properties/${p.slug}/`,
    og: photoFolder(p.slug),
    type: "article",
  });
}

function specs(p: Property): [IconName, string, string | number][] {
  return [
    ["bed", "Bedrooms", p.beds],
    ["bath", "Bathrooms", p.baths],
    ["ruler", "Interior", formatArea(p.interior, p.unit)],
    ["trees", "Plot", formatArea(p.plot, p.unit)],
    ["cal", p.renovated ? "Built / renovated" : "Built", p.renovated ? `${p.yearBuilt} / ${p.renovated}` : p.yearBuilt],
    ["pin", "Location", p.area],
  ];
}

function listingJsonLd(p: Property) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: `${p.name} (fictional listing)`,
    description: p.summary,
    url: absolute(`/properties/${p.slug}/`),
    image: absolute(`/og/${photoFolder(p.slug)}.jpg`),
    contentLocation: { "@type": "Place", name: `${p.area}, ${p.city}, ${p.country}` },
    ...(p.price != null && { offers: { "@type": "Offer", price: p.price, priceCurrency: p.currency, availability: "https://schema.org/InStock" } }),
    numberOfRooms: p.beds,
  };
}

export default async function PropertyPage({ params }: PageProps<"/properties/[slug]">) {
  const p = getProperty((await params).slug);
  if (!p) notFound();
  const advisor = advisors[p.advisorId];
  const photos = propertyPhotos(p.slug);
  const enquire = `/contact/?property=${p.slug}`;
  const priceLabel = p.price == null ? "Guide price" : "Price";
  const price = formatPrice(p);

  return (
    <main id="main" data-testid="property-detail" data-slug={p.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(listingJsonLd(p)) }} />
      <div className="container page-top">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/properties/">Properties</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{p.name}</span>
        </nav>
        <div className="detail-head">
          <div>
            <p className="overline muted" style={{ margin: "0 0 12px" }}>
              {typeLabel[p.type]} · {p.area}, {p.city}, {p.country}
            </p>
            <h1 className="display-l">{p.name}</h1>
          </div>
          {p.status && <span className="overline accent">{p.status}</span>}
        </div>
        <Gallery photos={photos} name={p.name} />
        <div className="detail-body">
          <article>
            <p
              className="body-l"
              style={{ margin: "0 0 48px", maxWidth: "56ch", fontFamily: "var(--font-serif)", fontSize: "clamp(24px,2.2vw,30px)", lineHeight: 1.3 }}
            >
              {p.summary}
            </p>
            <div className="spec-grid" data-testid="specs">
              {specs(p).map(([icon, label, value]) => (
                <div className="spec" key={label}>
                  <Icon name={icon} />
                  <dl style={{ margin: 0 }}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </dl>
                </div>
              ))}
            </div>
            <section className="detail-block" style={{ marginTop: 64 }} aria-labelledby="about-title">
              <h2 className="overline" id="about-title">
                About the residence
              </h2>
              <div className="prose body-l">
                {p.description.map((t) => (
                  <p key={t.slice(0, 24)}>{t}</p>
                ))}
              </div>
            </section>
            <section className="detail-block" aria-labelledby="features-title">
              <h2 className="overline" id="features-title">
                Features
              </h2>
              <ul className="feature-list">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
            <section className="detail-block" aria-labelledby="location-title">
              <h2 className="overline" id="location-title">
                Location
              </h2>
              <p className="body-l secondary" style={{ margin: 0, maxWidth: "60ch" }}>
                {p.location.summary}
              </p>
              <ul className="distances">
                {p.location.distances.map(([label, time]) => (
                  <li key={label}>
                    <span className="secondary">{label}</span>
                    <span>{time}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>
          <aside className="enquiry-card" aria-label="Enquire about this residence" data-testid="enquiry-card">
            <div>
              <span className="overline muted">{priceLabel}</span>
              <p className="h2" style={{ marginTop: 6 }} data-testid="price">
                {price}
              </p>
            </div>
            <hr className="rule" />
            <div className="advisor">
              <span className="monogram-avatar" aria-hidden="true">
                {advisor.initials[0]}
              </span>
              <div>
                <p className="h4">{advisor.name}</p>
                <p className="small muted" style={{ margin: "2px 0 0" }}>
                  {advisor.role} · {advisor.office}
                </p>
              </div>
            </div>
            <Link className="btn btn-primary" href={enquire} data-testid="enquire">
              Enquire about this residence <Icon name="arrow" className="arrow" />
            </Link>
            <p className="small muted" style={{ margin: 0 }}>
              Private viewings by appointment. Reference {reference(p)}.
            </p>
          </aside>
        </div>
      </div>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h1" id="more-title">
              You may also like
            </h2>
            <Link className="link" href="/properties/">
              All properties <Icon name="arrow" />
            </Link>
          </div>
          <div className="card-grid">
            {related(p).map((x, i) => (
              <ResidenceCard key={x.slug} property={x} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        overline="Private viewings"
        title={
          <>
            See it for <em>yourself</em>.
          </>
        }
        lede="Viewings are arranged privately and at your convenience, in person or by video with the advisor who represents the home."
        cta="Arrange a viewing"
        href={enquire}
      />

      <aside className="mobile-bar" aria-label="Price and enquiry">
        <div>
          <span className="small muted">{priceLabel}</span>
          <p className="price" style={{ margin: 0 }}>
            {price}
          </p>
        </div>
        <Link className="btn btn-primary" href={enquire} aria-label={`Enquire about ${p.name}`}>
          Enquire
        </Link>
      </aside>
    </main>
  );
}
