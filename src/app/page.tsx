import Link from "next/link";
import type { CSSProperties } from "react";
import { markets, properties, stats } from "@/content/site";
import { coverPhoto, photo, propertyPhotos } from "@/content/photos";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { ResidenceCard } from "@/components/property/ResidenceCard";
import { CtaBand } from "@/components/CtaBand";
import { Stats } from "@/components/Stats";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Estora · Exceptional homes in Europe & the United States",
    description:
      "A curated collection of luxury residences on the Riviera, the Lakes, the Atlantic and the Pacific. Estora is a fictional agency: a portfolio concept designed & built by bader.salis.",
    path: "/",
  }),
  title: { absolute: "Estora · Exceptional homes in Europe & the United States" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Home() {
  const featured = properties.filter((p) => p.featured);
  const spotlight = properties.find((p) => p.slug === "the-point-house")!;

  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <Picture photo={photo("hero", "01-dusk-villa-pools")} sizes="100vw" priority />
        </div>
        <div className="hero-content">
          <div className="container hero-grid">
            <div>
              <p className="overline fade-late" style={{ color: "rgba(255,255,255,.88)", margin: "0 0 24px" }}>
                Europe &amp; United States
              </p>
              <h1 className="display-xl" id="hero-title">
                <span className="line-mask">
                  <span style={{ "--i": 0 } as CSSProperties}>Exceptional homes,</span>
                </span>
                <span className="line-mask">
                  <span style={{ "--i": 1 } as CSSProperties}>
                    <em>thoughtfully</em> placed.
                  </span>
                </span>
              </h1>
              <p className="lede body-l fade-late">
                A curated collection of residences on the Riviera, the Lakes, the Atlantic and the Pacific, with advisors who know every one of them
                personally.
              </p>
              <div className="hero-actions fade-late">
                <Link className="btn btn-light" href="/properties/">
                  View the portfolio <Icon name="arrow" className="arrow" />
                </Link>
                <Link className="btn btn-ghost" href="/contact/">
                  Speak with an advisor
                </Link>
              </div>
            </div>
            <Link className="hero-feature fade-late" href={`/properties/${spotlight.slug}/`}>
              <Picture photo={coverPhoto(spotlight.slug)} alt="" sizes="88px" />
              <span>
                <span className="overline">Featured residence</span>
                <span className="h4" style={{ display: "block", marginTop: 4 }}>
                  {spotlight.name}
                </span>
                <span className="small" style={{ opacity: 0.8 }}>
                  {spotlight.city}, {spotlight.country} · {formatPrice(spotlight)}
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="overline accent">The collection</span>
              <h2 className="h1" id="featured-title" data-reveal="">
                Featured residences
              </h2>
            </div>
            <Link className="link" href="/properties/">
              View all {properties.length} properties <Icon name="arrow" />
            </Link>
          </div>
          <div className="card-grid featured">
            {featured.map((p, i) => (
              <ResidenceCard key={p.slug} property={p} featured delay={(i % 2) * 120} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="agency-title">
        <div className="container split">
          <div className="stack">
            <span className="overline accent">The agency</span>
            <h2 className="display-l" id="agency-title" data-reveal="">
              Fewer homes. <em>Deeper</em> knowledge.
            </h2>
            <p className="body-l secondary" data-reveal="" style={d(80)}>
              Estora represents a small number of exceptional residences at a time. Each is visited, photographed and understood by an advisor who lives in
              the market, so every conversation starts with real knowledge, not a listing sheet.
            </p>
            <p data-reveal="" style={d(160)}>
              <Link className="link" href="/about/">
                Our approach <Icon name="arrow" />
              </Link>
            </p>
          </div>
          <div className="duo">
            <div className="arch-frame arch" data-arch-reveal="">
              <Picture photo={photo("about", "01-architectural-detail")} sizes="(max-width: 900px) 55vw, 30vw" style={{ objectPosition: "50% 20%" }} />
            </div>
            <div className="arch-frame" data-arch-reveal="" style={d(140)}>
              <Picture photo={propertyPhotos("villa-serena")[1]} sizes="(max-width: 900px) 45vw, 22vw" />
            </div>
          </div>
        </div>
      </section>

      <Stats stats={stats} reveal />

      <section className="section" aria-labelledby="markets-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="overline accent">Our markets</span>
              <h2 className="h1" id="markets-title" data-reveal="">
                Eight places worth living
              </h2>
            </div>
            <p className="secondary" style={{ maxWidth: "38ch", margin: 0 }}>
              Four in Europe, four in the United States. Each one chosen for its light, its landscape and its long-term value.
            </p>
          </div>
          <ul className="markets" role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {markets.map((m, i) => (
              <li key={m.name}>
                <Link className="market" href={`/properties/?region=${m.region}`}>
                  <div className="arch-frame arch" data-arch-reveal="" style={d((i % 4) * 90)}>
                    <Picture photo={photo("markets", m.photo)} alt="" sizes="(max-width: 900px) 50vw, 25vw" />
                  </div>
                  <span className="label">
                    <span className="overline" style={{ color: "var(--color-text-accent-inverse)" }}>
                      {m.country}
                    </span>
                    <span className="h3">{m.name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        overline="Private advice"
        title={
          <>
            Begin a <em>private</em> conversation.
          </>
        }
        lede="Tell us what you are looking for. An advisor in the right market will reply personally, in confidence."
        cta="Speak with an advisor"
        maxWidth="14ch"
      />
    </main>
  );
}
