import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="notfound">
      <div>
        <div className="arch-outline" aria-hidden="true">
          E
        </div>
        <span className="overline accent">Error 404</span>
        <h1 className="display-l" style={{ margin: "16px 0 24px" }}>
          This door leads <em>nowhere</em>.
        </h1>
        <p className="body-l secondary" style={{ maxWidth: "44ch", margin: "0 auto 32px" }}>
          The page you were looking for has moved or no longer exists. Our residences, however, are exactly where we left them.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link className="btn btn-primary" href="/properties/">
            View properties <Icon name="arrow" className="arrow" />
          </Link>
          <Link className="btn btn-ghost" href="/">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
