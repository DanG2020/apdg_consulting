import Image from "next/image";
import Link from "next/link";
import { BarChart3, CircleHelp, Layers3, ShieldCheck, Store, Workflow } from "lucide-react";
import type { ReactNode } from "react";
import { company, navigation } from "@/content/company";

const icons = { store: Store, layers: Layers3, workflow: Workflow, chart: BarChart3, shield: ShieldCheck, support: CircleHelp };

export function ServiceIcon({ icon }: { icon: keyof typeof icons }) {
  const Icon = icons[icon];
  return <span className="service-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>;
}

export function Wordmark() {
  const [initials, ...descriptor] = company.name.split(" ");

  return (
    <Link href="/" className="wordmark" aria-label={company.name + " home"}>
      {company.logoPath
        ? <Image src={company.logoPath} alt="" width={36} height={36} />
        : <span className="brand-mark" aria-hidden="true"><i /><i /></span>}
      <span className="wordmark-type"><strong>{initials}</strong>{descriptor.length > 0 && <span>{descriptor.join(" ")}</span>}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="button button-dark header-cta">Discuss a Project</Link>
        <details className="mobile-nav">
          <summary aria-label="Navigation menu"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
            <a href="/contact" className="button button-dark">Discuss a Project</a>
          </nav>
        </details>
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
            <Link href="/services">Services</Link><Link href="/pricing">Pricing</Link>
            <Link href="/work">Project Examples</Link><Link href="/about">Our Team</Link>
            <Link href="/process">Our Process</Link>
          </nav>
          <nav aria-label="Footer contact">
            <h2>Get in touch</h2>
            <Link href="/contact">Contact / Get a quote</Link>
            <Link href="/pricing#support">Support plans</Link>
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
        <Link href="/contact" className="button button-accent">Tell Us About Your Project</Link>
      </div>
    </section>
  );
}
