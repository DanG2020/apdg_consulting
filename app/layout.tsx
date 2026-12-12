import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer, Header } from "@/components/site";
import { company, siteOrigin } from "@/content/company";
import "./globals.css";
import "./marketing.css";

const origin = siteOrigin();
const title = company.name + " | Software & Technology Consulting";

export const metadata: Metadata = {
  metadataBase: new URL(origin ?? "https://apdgconsulting.ca"),
  title: { default: title, template: `%s | ${company.name}` },
  description: company.description,
  openGraph: { title, description: company.description, type: "website", locale: "en_CA", siteName: company.name, ...(origin ? { url: origin } : {}) },
  twitter: { card: "summary", title, description: company.description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    ...(origin ? { url: origin, ...(company.logoPath ? { logo: new URL(company.logoPath, origin).href } : {}) } : {}),
    ...(company.email ? { email: company.email } : {}),
    ...(company.phone ? { telephone: company.phone } : {}),
    ...(company.social.length ? { sameAs: company.social.map((link) => link.href) } : {}),
    areaServed: { "@type": "AdministrativeArea", name: "Ontario, Canada" },
  };

  return (
    <html lang="en-CA">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
