import Image from "next/image";
import Link from "next/link";
import { BarChart3, CircleHelp, Layers3, ShieldCheck, Store, Workflow } from "lucide-react";
import type { ReactNode } from "react";
import { company } from "@/content/company";
import { SiteNavigation } from "@/components/site-navigation";

const icons = { store: Store, layers: Layers3, workflow: Workflow, chart: BarChart3, shield: ShieldCheck, support: CircleHelp };

export function ServiceIcon({ icon }: { icon: keyof typeof icons }) {
  const Icon = icons[icon];
  return <span className="service-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>;
}

export function Wordmark({ inHeader = false }: { inHeader?: boolean }) {
  return (
    <Link href="/" className={inHeader ? "header-brand" : "wordmark"} aria-label={company.name + " home"}>
      {inHeader ? (
        <>
          <svg className="header-brand-mark" viewBox="5 19 87 57" width="87" height="57" aria-hidden="true" focusable="false">
            <path className="header-brand-blue" d="M42.8 20.5h20.4a27.1 27.1 0 0 1 0 54.2h-3.5a13.9 13.9 0 0 0 5.2-9.7 17.6 17.6 0 0 0-1.7-35.1H48.5z" />
            <path fill="currentColor" d="M37.5 20.8a.6.6 0 0 1 1 0l11.6 19.5c1.4 2.3 1.7 4.5 3 6.4l8.5 13.8a9.5 9.5 0 0 1-8.1 14.2H33.3l4.3-9.7h11.7a7.5 7.5 0 0 0 0-15h-4.9l-6.5-11.1-21 35.8H5.7z" />
            <path className="header-brand-blue" d="M32 53.2h15.8a4.5 4.5 0 1 1 0 9H26.7z" />
          </svg>
          <span className="header-brand-type">
            <span className="header-brand-name">APDG</span>
            <span className="header-brand-label">Consulting</span>
          </span>
        </>
      ) : (
        <Image src={company.logoPath} alt={company.name} width={732} height={177} unoptimized />
      )}
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Wordmark inHeader />
        <SiteNavigation />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Wordmark /><p>Software and technology consulting for growing Ontario businesses.</p></div>
          <nav aria-label="Footer pages">
            <h2>Company</h2>
            <Link href="/services">Services</Link><Link href="/pricing">Working With Us</Link>
            <Link href="/work">Our Work</Link><Link href="/about">Our Team</Link>
            <Link href="/process">How We Build</Link><Link href="/demos">Demos</Link><Link href="/partners">Become a Referral Partner</Link>
          </nav>
          <nav aria-label="Footer contact">
            <h2>Get in touch</h2>
            <Link href="/contact">Contact / Get a quote</Link>
            <Link href="/pricing#support">Ongoing support</Link>
            {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
            {company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>}
            {company.social.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}</span><span>{company.serviceArea}</span></div>
      </div>
    </footer>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-link">{children}</Link>;
}

export function Action({ href = "/contact", children, secondary = false }: { href?: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={`button ${secondary ? "button-outline" : "button-dark"}`}>{children}</Link>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <section className="page-intro"><div className="shell">
    <p className="eyebrow">{label}</p><h1>{title}</h1><p className="intro-copy">{children}</p>
  </div></section>;
}

export function ProjectCallout() {
  return (
    <section className="shell section callout-section">
      <div className="callout">
        <h2>Have a project in mind?</h2>
        <p>Let’s build something that works for your business.</p>
        <Link href="/contact" className="button button-accent">Start a Project</Link>
      </div>
    </section>
  );
}
