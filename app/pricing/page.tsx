import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { SupportPricing } from "@/components/support-pricing";
import { formatCad, pricingFaqs, projectHelp, projects } from "@/content/pricing";
import { team } from "@/content/team";
import "./pricing.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "See starting prices for business websites, online stores, automation, and custom software from APDG.",
};

const projectGroups = [
  {
    id: "starter",
    jumpLabel: "Websites & stores",
    title: "Get Your Business Online",
    description: "Give customers a place to find you, get in touch, or buy from you.",
    priceScope: "For a basic website of up to 3 pages.",
    offerings: ["starter", "business", "store"],
    primaryPrice: { id: "starter", label: "Starter Website" },
    secondaryPrices: [{ id: "business", label: "Business Website" }, { id: "store", label: "Online Store" }],
    details: "Website and store details",
    action: "Discuss a Site or Store",
    href: "/contact?service=websites-ecommerce",
  },
  {
    id: "integration",
    jumpLabel: "Automation",
    title: "Make Your Business Run Smoother",
    description: "Connect the tools you already use to cut repeat data entry.",
    example: "For example, send new website inquiries straight to your existing customer list.",
    priceScope: "One defined task across two supported tools.",
    offerings: ["integration"],
    primaryPrice: { id: "integration", label: "One automation or integration" },
    secondaryPrices: [],
    details: "Workflow and integration details",
    action: "Improve My Workflow",
    href: "/contact?service=integrations",
  },
  {
    id: "custom",
    jumpLabel: "Custom software",
    title: "Build Something Custom",
    description: "Get a dashboard, portal, or internal tool built around how you work.",
    priceScope: "For one small internal tool or a dashboard using one prepared data source.",
    offerings: ["dashboard", "custom"],
    primaryPrice: { id: "dashboard", label: "Business tools" },
    secondaryPrices: [{ id: "custom", label: "Larger custom projects" }],
    details: "Custom project details",
    action: "Talk About Your Idea",
    href: "/contact?service=custom-software",
  },
];

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <section className="pricing-page-intro" aria-labelledby="pricing-title">
        <div className="shell pricing-intro-layout">
          <div>
            <p className="pricing-page-label">Pricing</p>
            <h1 id="pricing-title">Technology for your business. Clear pricing.</h1>
          </div>
          <div className="pricing-intro-copy">
            <p>Websites, online stores, automation, and custom software. Start with a free call and get a written scope and quote before work begins.</p>
          </div>
          <nav className="pricing-jump-links" aria-label="Pricing sections">
            {projectGroups.map(({ id, jumpLabel }) => <a href={`#${id}`} key={id}>{jumpLabel}<ArrowDown size={14} aria-hidden="true" /></a>)}
            <a href="#support">Ongoing support<ArrowDown size={14} aria-hidden="true" /></a>
          </nav>
        </div>
      </section>

      <section className="shell pricing-section" id="projects" aria-labelledby="pricing-projects-title">
        <h2 id="pricing-projects-title" className="sr-only">Project pricing</h2>
        <div className="pricing-project-grid">
          {projectGroups.map((group) => {
            const offerings = projects.filter((project) => group.offerings.includes(project.id));
            const startingPrice = offerings.find((project) => project.id === group.primaryPrice.id)?.price;

            return (
              <article className="pricing-category" id={group.id} key={group.id}>
                <div className="pricing-category-face">
                  <header>
                    <h3>{group.title}</h3>
                    <p className="pricing-category-description">{group.description}</p>
                  </header>
                  <div className="pricing-category-estimate">
                    {typeof startingPrice === "number" && (
                      <p className="pricing-category-price">
                        <span className="pricing-price-label">{group.primaryPrice.label}</span>{" "}
                        <span>from <strong>{formatCad(startingPrice)}</strong> CAD</span>
                      </p>
                    )}
                    <p>{group.priceScope}</p>
                    {group.example && <p className="pricing-automation-example">{group.example}</p>}
                    {group.secondaryPrices.length > 0 && (
                      <dl className="pricing-secondary-prices">
                        {group.secondaryPrices.map(({ id, label }) => {
                          const offering = offerings.find((project) => project.id === id);
                          return offering && (
                            <div key={id}>
                              <dt>{label}</dt>
                              <dd>{offering.price === null ? "Tailored quote" : `from ${formatCad(offering.price)} CAD`}</dd>
                            </div>
                          );
                        })}
                      </dl>
                    )}
                  </div>
                  <Link href={group.href} className="button pricing-project-action">
                    {group.action}<ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <details className="pricing-disclosure">
                  <summary>{group.details}<Plus size={17} aria-hidden="true" /></summary>
                  <div className="pricing-offerings">
                    {offerings.map((offering) => (
                      <div className="pricing-offering" id={offering.id === group.id ? undefined : offering.id} key={offering.id}>
                        <h4>{offering.name}</h4>
                        <p className="pricing-offering-price">{offering.price === null ? "Custom quote" : `From ${formatCad(offering.price)} CAD`}</p>
                        <p>{offering.description}</p>
                        <ul>{offering.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                        <p className="pricing-terms-note">{offering.note}</p>
                      </div>
                    ))}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
        <div className="pricing-project-foot">
          <p>Prices are in CAD before tax. Hosting, software subscriptions, and payment-processing fees are separate where applicable.</p>
          <details className="pricing-disclosure pricing-small-fix" id="small-fix">
            <summary><span>{projectHelp.name} <span>from {formatCad(projectHelp.price)} CAD</span></span><Plus size={17} aria-hidden="true" /></summary>
            <p>{projectHelp.description}</p>
          </details>
        </div>
      </section>

      <section className="pricing-care-section" id="support" aria-labelledby="pricing-support-title">
        <div className="shell pricing-section">
          <SupportPricing />
        </div>
      </section>

      <section className="shell pricing-section pricing-questions" aria-labelledby="pricing-questions-title">
        <h2 id="pricing-questions-title">Common questions</h2>
        <div className="pricing-faq-grid">
          {pricingFaqs.map(({ question, answer }) => (
            <details className="pricing-disclosure" key={question}>
              <summary>{question}<Plus size={17} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="pricing-close" aria-labelledby="pricing-close-title">
        <div className="shell">
          <div>
            <h2 id="pricing-close-title">Not sure where to start?</h2>
            <p>Tell us what you’re working on. {team[0].name} will help arrange a free introductory call, and we’ll follow up with a written scope and quote.</p>
          </div>
          <Link href="/contact" className="button button-accent">Talk to Our Team <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
