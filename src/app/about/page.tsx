import type { CSSProperties } from "react";
import { advisors, faq, services, stats, values } from "@/content/site";
import { photo } from "@/content/photos";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { Stats } from "@/components/Stats";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Estora is a fictional boutique agency for exceptional homes, founded in London in 2009 in this portfolio concept. Our values, services, advisors and answers to common questions.",
  path: "/about/",
});

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function AboutPage() {
  return (
    <main id="main">
      <section className="container" style={{ paddingTop: 96, paddingBottom: "var(--section)" }}>
        <div className="split" style={{ alignItems: "end" }}>
          <div className="stack">
            <span className="overline accent">About Estora</span>
            <h1 className="display-l">
              A boutique agency for <em>exceptional</em> homes
            </h1>
            <p className="body-l secondary">
              Estora was founded in London in 2009 on a simple idea: that the most remarkable homes deserve to be represented by people who know them
              intimately. Today our advisors work across eight markets in Europe and the United States, with offices in London, New York and Marbella.
            </p>
          </div>
          <div className="arch-frame arch" style={{ aspectRatio: "1 / 1.08" }}>
            <Picture photo={photo("about", "01-architectural-detail")} sizes="(max-width: 900px) 100vw, 50vw" priority style={{ objectPosition: "50% 0" }} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="values-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h1" id="values-title">
              What guides us
            </h2>
          </div>
          <div className="values">
            {values.map((v, i) => (
              <div className="value" key={v.title} data-reveal="" style={d(i * 100)}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{v.title}</h3>
                <p className="secondary">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inverse" aria-labelledby="services-title">
        <div className="container" style={{ paddingTop: "var(--section)", paddingBottom: "var(--section)" }}>
          <div className="section-head">
            <div>
              <span className="overline accent">How we help</span>
              <h2 className="h1" id="services-title" style={{ marginTop: 16 }}>
                Services
              </h2>
            </div>
          </div>
          <div className="services">
            {services.map((s) => (
              <div className="service" key={s.title}>
                <h3 className="h4">{s.title}</h3>
                <p className="small muted">{s.body}</p>
              </div>
            ))}
          </div>
          <Stats stats={stats} bare />
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="overline accent">The people</span>
              <h2 className="h1" id="team-title" style={{ marginTop: 16 }}>
                Our advisors
              </h2>
            </div>
            <p className="secondary" style={{ maxWidth: "40ch", margin: 0 }}>
              A small team with deep roots in the places they represent.
            </p>
          </div>
          {/* D-009: fictional advisors appear as monogram cards, never as photos of real people. */}
          <ul className="team" role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {Object.values(advisors).map((a, i) => (
              <li className="team-card" key={a.id} data-reveal="" style={d(i * 80)}>
                <span className="monogram-avatar" aria-hidden="true">
                  {a.initials[0]}
                </span>
                <div>
                  <h3 className="h3">{a.name}</h3>
                  <p className="small secondary" style={{ margin: "4px 0 0" }}>
                    {a.role}
                  </p>
                  <p className="small muted" style={{ margin: "2px 0 0" }}>
                    {a.office}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="faq-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2 className="h1" id="faq-title">
              Questions, answered
            </h2>
          </div>
          <div className="faq">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Icon name="plus" className="plus" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
