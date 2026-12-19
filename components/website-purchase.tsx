import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { PaymentTimeline } from "@/components/payment-timeline";
import { websitePricing } from "@/content/pricing";
import { formatCad } from "@/lib/cad";

const websiteDeliverables = [
  {
    title: "Design and functionality",
    summary: "A tailored site with the pages and customer actions your business needs.",
    items: [
      "Responsive layouts for desktop, tablet, and mobile",
      "Home, About, Services, and Contact content within the agreed scope",
      "Contact forms, supported booking integrations, and FAQ or blog functionality where appropriate",
    ],
  },
  {
    title: "Search foundations",
    summary: "Technical SEO and a clear site structure for search engines and AI-powered discovery.",
    items: [
      "Foundational on-page SEO, page titles, meta descriptions, and meaningful headings",
      "Sitemap, robots configuration, and relevant structured data",
      "Google Analytics and Search Console setup where authorized",
    ],
  },
  {
    title: "Engineering and handover",
    summary: "A maintainable site tested on the journeys your customers use.",
    items: [
      "Performance optimization and accessibility checks",
      "HTTPS configuration and form spam protection",
      "Testing important customer journeys, plus documented launch and handover",
    ],
  },
];

export function WebsitePurchase() {
  const { build, deposit, months, installment, monthlyCare, monthlyTotal, firstYearTotal } = websitePricing;

  return <section className="purchase-comparison" id="website-purchase" aria-labelledby="purchase-title">
    <div className="working-section-heading">
      <div>
        <h2 id="purchase-title">Two ways to pay for your website</h2>
        <p>Both starting prices cover a standard business website with mobile-friendly pages, basic SEO, and launch and handover.</p>
      </div>
    </div>
    <div className="purchase-options">
      <article>
        <h3>Pay upfront</h3>
        <p className="purchase-price">From <strong>{formatCad(build)}</strong></p>
        <p>Pay once for the website build. Add optional Managed Care from {formatCad(monthlyCare)}/month.</p>
        <Link className="button button-outline" href="/contact?service=websites-ecommerce&from=pricing">Start a website project</Link>
      </article>
      <article>
        <h3>Managed Launch</h3>
        <p className="purchase-price">From <strong>{formatCad(monthlyTotal)}<span>/mo</span></strong></p>
        <p className="purchase-terms"><strong>{formatCad(deposit)} upfront</strong>, then {months} monthly payments including the website and Managed Care.</p>
        <dl className="purchase-terms-grid">
          <dt>Website development</dt><dd>{formatCad(build)}</dd>
          <dt>Care for {months} months</dt><dd>{formatCad(monthlyCare * months)}</dd>
          <dt>First-year starting total</dt><dd>{formatCad(firstYearTotal)}</dd>
        </dl>
        <p>Each payment covers {formatCad(installment)} toward the website and {formatCad(monthlyCare)} for Managed Care. After payment {months}, the installment ends and optional care can continue from {formatCad(monthlyCare)}/month.</p>
        <a className="button button-outline" href="#payment-timeline">Explore the payments</a>
      </article>
    </div>
    <section className="purchase-included" aria-labelledby="website-inclusions">
      <div className="purchase-included-heading">
        <h3 id="website-inclusions">What the website price includes</h3>
        <p>Your quote confirms the pages and features included in your build.</p>
      </div>
      <div className="purchase-inclusion-list">
        {websiteDeliverables.map(({ title, summary, items }) => <details key={title}>
          <summary><strong>{title}</strong><ChevronDown size={17} aria-hidden="true" /><span>{summary}</span></summary>
          <ul role="list">{items.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
        </details>)}
      </div>
    </section>
    <p className="purchase-fees">Prices are in CAD, before applicable taxes and any disclosed third-party fees. Your quote confirms hosting, domain, software fees, ownership, and handover.</p>
    <p className="purchase-fees">Extensive content production, online stores, advanced integrations, and custom software need <a className="text-link" href="#projects">a separate quote</a>.</p>
    <PaymentTimeline build={build} deposit={deposit} months={months} installment={installment} monthlyCare={monthlyCare} monthlyTotal={monthlyTotal} />
    <details className="purchase-breakdown">
      <summary>Hosting, fees, and ownership</summary>
      <div>
        <p>Your proposal lists which hosting, domain, and software fees are included and which you pay separately.</p>
        <p>The written agreement sets out website and domain ownership, access, payment and cancellation terms, transfer, and handover.</p>
      </div>
    </details>
  </section>;
}
