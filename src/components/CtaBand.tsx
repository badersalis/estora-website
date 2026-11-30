import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/content/types";
import { photo as getPhoto } from "@/content/photos";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";

interface Props {
  overline: string;
  title: ReactNode;
  lede: string;
  cta: string;
  href?: string;
  maxWidth?: string;
  photo?: Photo;
}

/** Full-bleed navy band with a dimmed photograph and one call to action (text over the scrim meets AA). */
export function CtaBand({ overline, title, lede, cta, href = "/contact/", maxWidth = "14ch", photo }: Props) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <Picture photo={photo ?? getPhoto("cta", "01-evening-terrace")} alt="" sizes="100vw" />
      <div className="container">
        <span className="overline" style={{ color: "var(--color-text-accent-inverse)" }}>
          {overline}
        </span>
        <h2 className="display-l" id="cta-title" style={{ maxWidth, marginTop: 16 }} data-reveal="">
          {title}
        </h2>
        <p className="lede body-l">{lede}</p>
        <Link className="btn btn-light" href={href}>
          {cta} <Icon name="arrow" className="arrow" />
        </Link>
      </div>
    </section>
  );
}
