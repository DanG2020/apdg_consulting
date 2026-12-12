import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingClose, MarketingHero } from "@/components/marketing";
import { TextLink } from "@/components/site";
import { capabilities } from "@/content/capabilities";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Build, look after, improve, and connect the technology your Ontario business depends on.",
  alternates: { canonical: "/services" },
};

const bookmarks = {
  build: ["websites-ecommerce", "custom-software"],
  care: ["support", "security"],
  grow: ["analytics-ai"],
  automate: ["integrations"],
};

const examples = [
  {
    business: "Home services & trades",
    title: "Get quote requests out of the inbox.",
    copy: "Give customers a clear way to request a quote. Route requests to the right person and add follow-up when your existing tools support it.",
    href: "/contact?service=integrations", action: "Discuss a Quote Workflow",
  },
  {
    business: "Independent retail",
    title: "Make it easier to find and buy the right product.",
    copy: "Improve the catalogue and checkout, then see which pages need attention. We can also assess connections to your inventory and order tools.",
    href: "/demos/retail", action: "Try the Retail Demo",
  },
  {
    business: "Appointment-based businesses",
    title: "Make booking the natural next step.",
    copy: "Explain your services, guide visitors to your existing booking page, and agree on checks for the parts of the site people rely on.",
    href: "/industries/clinics", action: "Explore the Clinic Example",
  },
  {
    business: "Wholesale & distribution",
    title: "Give emailed orders a clear next step.",
    copy: "Turn a recurring quote or order request into a draft your team can check, approve, and route into an existing system.",
    href: "/work#wholesale", action: "Try the Order Review Demo",
  },
];

export default function ServicesPage() {
  return <>
    <MarketingHero label="Solutions" title="Make your technology work harder for you.">
      <p>Start with a new build, fix an existing workflow, or get ongoing help from a team that knows your systems.</p>
      <nav className="market-anchor-nav" aria-label="Solution capabilities">
        {capabilities.map(({ id, title }) => <a key={id} href={"#" + id}>{title}</a>)}
      </nav>
    </MarketingHero>

    <section className="shell market-section market-split" aria-labelledby="solution-capabilities">
      <div><h2 id="solution-capabilities">Where can we help?</h2><p className="market-intro">Choose a starting point. We’ll agree on what’s included before any work begins.</p></div>
      <div className="market-solution-rows">
        {capabilities.map(({ id, title, outcome, scope, service }) => <article key={id} id={id}>
          {bookmarks[id].map(bookmark => <span key={bookmark} id={bookmark} className="market-bookmark" aria-hidden="true" />)}
          <h3>{title}</h3><div><p className="market-strong">{outcome}</p><p>{scope}</p>
            <TextLink href={"/contact?service=" + service}>Discuss {title === "Care" ? "Ongoing Care" : title === "Grow" ? "An Improvement" : title === "Build" ? "A Build" : "An Automation"} <ArrowRight size={15} aria-hidden="true" /></TextLink>
          </div>
        </article>)}
      </div>
    </section>

    <section className="market-tint" aria-labelledby="solution-examples">
      <div className="shell market-section">
        <header className="market-section-head"><div><h2 id="solution-examples">Different businesses. Familiar problems.</h2><p>Four examples of work we could scope with you.</p></div><Link href="/work" className="text-link">Explore Our Work <ArrowRight size={16} aria-hidden="true" /></Link></header>
        <div className="market-case-grid">
          {examples.map(({ business, title, copy, href, action }) => <article key={business}>
            <p className="market-label">{business}</p><h3>{title}</h3><p>{copy}</p><TextLink href={href}>{action} <ArrowRight size={15} aria-hidden="true" /></TextLink>
          </article>)}
        </div>
      </div>
    </section>
    <MarketingClose>We’ll help identify a first step and put the scope and quote in writing.</MarketingClose>
  </>;
}
