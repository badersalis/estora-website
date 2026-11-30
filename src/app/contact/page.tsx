import { contact, interests, properties } from "@/content/site";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Speak with an Estora advisor about buying, selling or investing. A demo enquiry form: nothing is sent or stored in this portfolio concept.",
  path: "/contact/",
});

export default function ContactPage() {
  const options = properties.map((p) => ({ slug: p.slug, name: p.name, city: p.city, label: `${p.name}, ${p.city}` }));
  return (
    <main id="main">
      <section className="container" style={{ paddingTop: 96, paddingBottom: "var(--section)" }}>
        <div className="split contact-split" style={{ alignItems: "start" }}>
          <div className="stack">
            <span className="overline accent">Contact</span>
            <h1 className="display-l">
              Speak with an <em>advisor</em>
            </h1>
            <p className="body-l secondary">
              Whether you are buying, selling or simply exploring, an advisor in the right market will reply personally, usually within one working day.
            </p>
            <hr className="rule" style={{ margin: "48px 0" }} />
            <div className="offices">
              {contact.offices.map((o) => (
                <div className="office" key={o.city}>
                  <h2 className="h3">{o.city}</h2>
                  <p>{o.address}</p>
                  <p>{o.line}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <EnquiryForm options={options} interests={interests} />
          </div>
        </div>
      </section>
    </main>
  );
}
