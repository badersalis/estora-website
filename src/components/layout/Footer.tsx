/* eslint-disable @next/next/no-img-element -- SVG brand marks need no optimisation */
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { asset } from "@/lib/paths";
import { contact } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer inverse">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="h3" style={{ maxWidth: "16ch", margin: 0 }}>
              Exceptional homes in the places you love.
            </p>
            <Link className="link" href="/contact/" style={{ marginTop: 24, color: "#fff" }}>
              Begin a conversation <Icon name="arrow" />
            </Link>
          </div>
          <div>
            <h2 className="overline">Explore</h2>
            <ul>
              <li><Link href="/properties/">Properties</Link></li>
              <li><Link href="/properties/?region=europe">Europe</Link></li>
              <li><Link href="/properties/?region=us">United States</Link></li>
              <li><Link href="/about/">About Estora</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="overline">Offices</h2>
            <ul>
              {contact.offices.map((o) => (
                <li key={o.city}>
                  {o.city}, {o.district}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="overline">Contact</h2>
            <ul>
              <li><Link href="/contact/">Enquiries</Link></li>
              <li><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Link href="/privacy/">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-mark" aria-hidden="true">
          <div className="mono">
            <img src={asset("/brand/estora-monogram-white.svg")} alt="" width={64} height={80} loading="lazy" />
          </div>
          <div className="word">
            <img src={asset("/brand/estora-wordmark-white.svg")} alt="" width={218} height={40} loading="lazy" />
          </div>
        </div>
        <div className="footer-legal">
          <span data-testid="disclosure">
            Estora is a fictional agency. Portfolio concept designed &amp; built by bader.salis. © 2026 · Properties, prices and
            people are invented.
          </span>
          <span>
            <Link href="/privacy/">Privacy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
