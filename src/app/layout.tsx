import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Estora",
  description: "Estora is a fictional luxury real estate agency. Portfolio concept designed & built by bader.salis.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
