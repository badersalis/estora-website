import type { CSSProperties } from "react";

/** Credibility band. The figures are fictional and say so (D-005). */
export function Stats({ stats, reveal = false, bare = false }: { stats: [string, string][]; reveal?: boolean; bare?: boolean }) {
  const list = (
    <>
      <div className="stats" style={{ margin: bare ? "96px 0 0" : 0 }}>
        {stats.map(([n, l], i) => (
          <div className="stat" key={l} data-reveal={reveal ? "" : undefined} style={reveal ? ({ "--d": `${i * 80}ms` } as CSSProperties) : undefined}>
            <span className="num">{n}</span>
            <span className="small muted">{l}</span>
          </div>
        ))}
      </div>
      <p className="small muted" style={{ margin: "40px 0 0" }}>
        Figures are fictional, created for this portfolio concept.
      </p>
    </>
  );
  if (bare) return list;
  return (
    <section className="inverse" aria-label="Estora in figures">
      <div className="container" style={{ paddingTop: 96, paddingBottom: 96 }}>
        {list}
      </div>
    </section>
  );
}
