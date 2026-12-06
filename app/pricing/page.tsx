import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { SupportPricing } from "@/components/support-pricing";
import { company } from "@/content/company";
import { formatCad, pricingFaqs, projectHelp, projects, supportPlans } from "@/content/pricing";
import "./pricing.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Compare starting prices for APDG websites, integrations, and custom software, plus optional ongoing care.",
};

const projectGroups = [
  {
    id: "starter",
    title: "Websites & Ecommerce",
    description: "Professional websites, larger business sites, and online stores.",
    ecommercePrice: projects.find((project) => project.id === "store")?.price,
    disclosure: "Website and store options",
    offerings: ["starter", "business", "store"],
  },
  {
    id: "integration",
    title: "Integrations & Automation",
    description: "Connect two supported tools, automate one workflow, or deploy one application.",
    disclosure: "Integration and deployment scope",
    offerings: ["integration"],
  },
  {
    id: "custom",
    title: "Custom Software & Infrastructure",
    description: "Applications, portals, dashboards, APIs, and larger backend or infrastructure projects.",
    disclosure: "Custom project options",
    offerings: ["dashboard", "custom"],
  },
];

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <section className="pricing-page-intro" aria-labelledby="pricing-title">
        <div className="shell pricing-intro-layout">
          <h1 id="pricing-title">Transparent pricing.<br />Built around your business.</h1>
          <div>
            <p>Clear starting prices for common projects. Tailored quotes for everything else.</p>
            <a href="#support">Ongoing care from {formatCad(supportPlans[0].price)} CAD/month <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="shell pricing-section" id="projects" aria-labelledby="pricing-projects-title">
        <h2 id="pricing-projects-title">Project pricing</h2>
        <div className="pricing-project-grid">
          {projectGroups.map((group) => {
            const offerings = projects.filter((project) => group.offerings.includes(project.id));
            const startingPrice = offerings.find((project) => project.id === group.id)?.price;

            return (
              <article className="pricing-category" id={group.id} key={group.id}>
                <h3>{group.title}</h3>
                {typeof startingPrice === "number" ? (
                  <p className="pricing-category-price"><span>Starting at</span> <strong>{formatCad(startingPrice)}</strong> CAD</p>
                ) : (
                  <p className="pricing-category-price"><strong>Custom quote</strong></p>
                )}
                <p className="pricing-category-description">
                  {group.description} {typeof group.ecommercePrice === "number" && <>Ecommerce starts at {formatCad(group.ecommercePrice)} CAD.</>}
                </p>
                <details className="pricing-disclosure">
                  <summary>{group.disclosure}<Plus size={17} aria-hidden="true" /></summary>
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

        <p className="pricing-price-note">Starting prices are in CAD before tax and apply to the listed scopes. Hosting, domains, and third-party software are separate where applicable.</p>
        <details className="pricing-disclosure pricing-small-fix" id="small-fix">
          <summary><span>{projectHelp.name} <span className="pricing-fix-price">· From {formatCad(projectHelp.price)} CAD</span></span><Plus size={17} aria-hidden="true" /></summary>
          <p>{projectHelp.description}</p>
        </details>
      </section>

      <section className="pricing-care-section" id="support" aria-labelledby="pricing-support-title">
        <div className="shell pricing-section">
          <SupportPricing />
          <details className="pricing-disclosure pricing-care-terms">
            <summary>Support terms and exclusions<Plus size={17} aria-hidden="true" /></summary>
            <dl>
              <dt>Contact and hours</dt>
              <dd>Email the team that supports your setup. Hours are {company.supportHours}.</dd>
              <dt>Allowances and response</dt>
              <dd>Unused time resets each billing month, including on annual plans. Reply targets apply to the first response. We schedule the work with you from there.</dd>
              <dt>Separate costs</dt>
              <dd>Hosting and software fees are separate. We quote larger changes and existing issues before starting work.</dd>
            </dl>
          </details>
        </div>
      </section>

      <section className="shell pricing-section pricing-questions" aria-labelledby="pricing-questions-title">
        <h2 id="pricing-questions-title">Common questions</h2>
        <div className="pricing-faq-grid">
          {pricingFaqs.slice(0, 4).map(({ question, answer }) => (
            <details className="pricing-disclosure" key={question}>
              <summary>{question}<Plus size={17} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <details className="pricing-disclosure pricing-extra-faq">
          <summary>Annual billing, deposits, and handover<Plus size={17} aria-hidden="true" /></summary>
          <dl>
            {pricingFaqs.slice(4).map(({ question, answer }) => (
              <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
            ))}
          </dl>
        </details>
      </section>

      <section className="pricing-close" aria-labelledby="pricing-close-title">
        <div className="shell">
          <h2 id="pricing-close-title">Have something in mind? <span>Let’s scope it together.</span></h2>
          <Link href="/contact" className="button button-accent">Start a Project <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
