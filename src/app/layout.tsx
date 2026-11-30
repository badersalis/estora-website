import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { ViewTransition } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { IconSprite } from "@/components/ui/Icon";
import { MotionRuntime } from "@/components/motion/MotionRuntime";
import { HEAD_SCRIPT } from "@/components/motion/head-script";
import { contact } from "@/content/site";
import { absolute, SITE_URL } from "@/lib/paths";
import { DEFAULT_DESCRIPTION, jsonLd, SITE_NAME } from "@/lib/seo";
import "./globals.css";

/* Self-hosted at build by next/font (SIL OFL, D-010): no runtime request to Google. */
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", display: "swap" });

/* Pages can't send headers, so the CSP is a meta tag (threat model §CSP). 'unsafe-inline' scripts are needed for the
   Next.js bootstrap in a static export; form-action 'none' enforces that the enquiry form never posts anywhere (T3). */
const CSP = [
  "default-src 'self'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
].join("; ");

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: "Estora · Exceptional homes in Europe & the United States", template: "%s · Estora" },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "bader.salis" }],
  creator: "bader.salis",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0A1424",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Estora (fictional)",
  description: "A fictional boutique real estate agency created as a portfolio concept. Not a real business.",
  url: absolute("/"),
  logo: absolute("/brand/estora-app-icon.svg"),
  email: contact.email,
  areaServed: ["Spain", "Italy", "France", "Portugal", "United States"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
      </head>
      <body>
        <IconSprite />
        <Header />
        <ViewTransition>{children}</ViewTransition>
        <Footer />
        <MotionRuntime />
      </body>
    </html>
  );
}
