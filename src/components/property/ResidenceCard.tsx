import Link from "next/link";
import type { Property } from "@/content/types";
import { coverPhoto } from "@/content/photos";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { formatArea, formatPrice } from "@/lib/format";

interface Props {
  property: Property;
  delay?: number;
  /** Featured cards are 2-up (5:4); the portfolio grid is 3-up (4:5). */
  featured?: boolean;
  headingLevel?: "h2" | "h3";
  /** First-viewport card: no reveal (motion-spec §3), image loads eagerly; "lcp" also raises its priority. */
  above?: boolean | "lcp";
}

export function ResidenceCard({ property: p, delay = 0, featured = false, headingLevel = "h3", above = false }: Props) {
  const H = headingLevel;
  const price = formatPrice(p);
  return (
    <Link
      className="residence-card"
      href={`/properties/${p.slug}/`}
      data-reveal={above ? undefined : ""}
      data-testid="residence-card"
      data-slug={p.slug}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      <div className="media">
        <Picture
          photo={coverPhoto(p.slug)}
          alt=""
          priority={above === "lcp"}
          eager={above === true}
          sizes={featured ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"}
        />
        {p.status && <span className="tag overline">{p.status}</span>}
        <span className="round-btn go" aria-hidden="true">
          <Icon name="arrow" />
        </span>
      </div>
      <div className="meta">
        <span className="overline muted">
          {p.area} · {p.country}
        </span>
        <div className="row">
          <H className="h3">
            <span className="name">{p.name}</span>
          </H>
        </div>
        <div className="row">
          <span className="price">{price}</span>
        </div>
        <div className="specs">
          <span>{p.beds} beds</span>
          <span>{p.baths} baths</span>
          <span>{formatArea(p.interior, p.unit)}</span>
        </div>
      </div>
    </Link>
  );
}
