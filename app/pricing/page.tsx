import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Globe2, Layers3, Plus, Workflow } from "lucide-react";
import { SupportPricing } from "@/components/support-pricing";
import { formatCad, pricingFaqs, projectHelp, projects } from "@/content/pricing";
import "./pricing.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "See starting prices for business websites, online stores, automation, and custom software from APDG.",
};

const projectGroups = [
  {
    id: "starter",
    icon: Globe2,
    title: "Get Your Business Online",
    description: "Give customers a place to find you, get in touch, or buy from you.",
    priceScope: "For a basic website of up to 3 pages.",
    offerings: ["starter", "business", "store"],
    highlights: ["business", "store"],
    details: "Website and store details",
    action: "Discuss a Website",
    href: "/contact?service=websites-ecommerce",
  },
  {
    id: "integration",
    icon: Workflow,
    title: "Make Your Business Run Smoother",
    description: "Connect the tools you use, cut repeat data entry, and keep business information in the right place.",
    priceScope: "For one workflow or connection.",
    offerings: ["integration"],
    highlights: [],
    details: "Workflow and integration details",
    action: "Improve My Workflow",
    href: "/contact?service=integrations",
  },
  {
    id: "custom",
    icon: Layers3,
    title: "Build Something Custom",
    description: "Get a dashboard, customer portal, or business tool designed around how you work.",
    priceScope: "We agree on what to build and what it’ll cost.",
    offerings: ["dashboard", "custom"],
    highlights: ["dashboard"],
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
            <h1 id="pricing-title">Start with what you need.</h1>
          </div>
          <div className="pricing-intro-copy">
            <p>Clear starting prices for common projects and written quotes for work tailored to your business.</p>
            <a href="#support">Explore optional ongoing care <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="shell pricing-section" id="projects" aria-labelledby="pricing-projects-title">
        <h2 id="pricing-projects-title">What would you like to do?</h2>
        <div className="pricing-project-grid">
          {projectGroups.map(({ icon: Icon, ...group }) => {
            const offerings = projects.filter((project) => group.offerings.includes(project.id));
            const startingPrice = offerings.find((project) => project.id === group.id)?.price;
            const highlights = offerings.filter((project) => group.highlights.includes(project.id));

            return (
              <article className="pricing-category" id={group.id} key={group.id}>
                <span className="pricing-category-icon"><Icon size={24} strokeWidth={1.65} aria-hidden="true" /></span>
                <h3>{group.title}</h3>
                <p className="pricing-category-description">{group.description}</p>
                <div className="pricing-category-estimate">
                  <p className="pricing-category-price">
                    {typeof startingPrice === "number" ? (
                      <>From <strong>{formatCad(startingPrice)}</strong> CAD</>
                    ) : (
                      <strong>Custom quote</strong>
                    )}
                  </p>
                  <p>{group.priceScope}</p>
                  {highlights.length > 0 && (
                    <ul className="pricing-price-examples">
                      {highlights.map(({ id, name, price }) => price !== null && (
                        <li key={id}><span>{name}</span> <strong>from {formatCad(price)} CAD</strong></li>
                      ))}
                    </ul>
                  )}
                </div>
                <Link href={group.href} className="button pricing-project-action">
                  {group.action}<ArrowRight size={16} aria-hidden="true" />
                </Link>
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
            <p>Tell us what you’re trying to accomplish. We’ll recommend the simplest solution that makes sense for your business.</p>
          </div>
          <Link href="/contact" className="button button-accent">Start a Project <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
