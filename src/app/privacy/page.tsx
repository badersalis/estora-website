import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "Estora is a fictional agency. This portfolio site collects nothing and uses no cookies, analytics or tracking.",
  path: "/privacy/",
});

const h2 = { margin: "48px 0 16px" };

export default function PrivacyPage() {
  return (
    <main id="main">
      <article className="container" style={{ paddingTop: 96, paddingBottom: "var(--section)", maxWidth: 880 }}>
        <span className="overline accent">Legal</span>
        <h1 className="display-l" style={{ margin: "16px 0 48px" }}>
          Privacy
        </h1>
        <div className="prose body-l">
          <p>
            <strong>Estora is a fictional agency.</strong> This website is a portfolio concept designed and built by bader.salis. Its properties, prices,
            people, offices and figures are invented.
          </p>
          <h2 className="h3" style={h2}>
            What we collect
          </h2>
          <p>Nothing. The enquiry form checks your entries in your browser and shows a confirmation, but it does not send, store or share any information.</p>
          <h2 className="h3" style={h2}>
            Cookies and analytics
          </h2>
          <p>This site uses no cookies, no analytics and no tracking of any kind, so there is nothing to consent to.</p>
          <h2 className="h3" style={h2}>
            Hosting
          </h2>
          <p>
            The site is served as static files by GitHub Pages. GitHub may keep technical server logs, such as IP addresses, for security; see GitHub&rsquo;s
            privacy statement. The site itself sets no cookies and loads nothing from third parties.
          </p>
          <h2 className="h3" style={h2}>
            Photography
          </h2>
          <p>Photographs are free images from Unsplash, used under the Unsplash License, and depict homes unrelated to the fictional listings.</p>
          <p className="small muted" style={{ marginTop: 48 }}>
            Last updated 30 November 2026.
          </p>
        </div>
      </article>
    </main>
  );
}
