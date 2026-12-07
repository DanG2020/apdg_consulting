import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import { SupportPricing } from "@/components/support-pricing";
import { formatCad, pricingFaqs, projectHelp, projects } from "@/content/pricing";
import { team } from "@/content/team";
import { ProjectSelector } from "./project-selector";
import "./pricing.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "See starting prices for business websites, online stores, automation, and custom software from APDG.",
};

type ProjectId = (typeof projects)[number]["id"];

const projectGroups: { id: ProjectId; alias: string; label: string; title: string; description: string; offerings: ProjectId[]; action: string; href: string }[] = [
  {
    id: "starter",
    alias: "websites",
    label: "Get my business online",
    title: "Websites & online stores",
    description: "Give customers a place to find you, get in touch, or buy.",
    offerings: ["starter", "business", "store"],
    action: "Discuss a Site or Store",
    href: "/contact?service=websites-ecommerce",
  },
  {
    id: "integration",
    alias: "automation",
    label: "Connect my tools",
    title: "Automation & integrations",
    description: "Use the tools you have to cut repeat work. For example, send website inquiries straight to your customer list.",
    offerings: ["integration"],
    action: "Discuss an Automation",
    href: "/contact?service=integrations",
  },
  {
    id: "custom",
    alias: "software",
    label: "Build a business tool",
    title: "Custom software",
    description: "Build an internal tool, dashboard, portal, or system around the way your business works.",
    offerings: ["dashboard", "custom"],
    action: "Discuss Custom Software",
    href: "/contact?service=custom-software",
  },
];

const shortScopes: Record<ProjectId, string> = {
  starter: "Up to 3 standard pages and a contact form.",
  business: "Up to 5 standard pages with a tailored design.",
  store: "A theme-based storefront for up to 10 products.",
  integration: "One defined workflow across two supported tools or one application deployment.",
  dashboard: "One small internal tool or a dashboard using one prepared data source.",
  custom: "Larger applications, portals, APIs, and infrastructure work.",
};

const projectOptions = projectGroups.map((group) => {
  const offerings = projects.filter((project) => group.offerings.includes(project.id));
  const startingPrice = offerings[0]?.price;
  if (typeof startingPrice !== "number") throw new Error(`Missing starting price for ${group.id}`);

  return {
    id: group.id,
    label: group.label,
    title: group.title,
    startingPrice: formatCad(startingPrice),
    fragments: [group.alias, ...group.offerings],
    panel: (
      <section className="pricing-panel-content" aria-labelledby={`${group.id}-title`}>
        <span className="pricing-fragment" id={group.alias} aria-hidden="true" />
        <div className="pricing-panel-heading">
          <h2 id={`${group.id}-title`}>{group.title}</h2>
          <p>{group.description}</p>
        </div>
        {offerings.map((offering) => (
          <div className="pricing-offering" id={offering.id === group.id ? undefined : offering.id} key={offering.id}>
            <div className="pricing-offering-line">
              <h3>{offering.name}</h3>
              <p className="pricing-offering-price">
                {offering.price === null ? "Tailored quote" : <>from <strong>{formatCad(offering.price)}</strong> CAD</>}
              </p>
            </div>
            <p className="pricing-offering-scope">{shortScopes[offering.id]}</p>
            <details className="pricing-disclosure pricing-offering-details">
              <summary>What’s included<span className="sr-only"> with {offering.name}</span><ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="pricing-offering-terms">
                <p>{offering.description}</p>
                <ul>{offering.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <p>{offering.note}</p>
              </div>
            </details>
          </div>
        ))}
        <div className="pricing-panel-action">
          <Link href={group.href} className="button button-dark">{group.action}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    ),
  };
});

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <section className="pricing-page-intro" aria-labelledby="pricing-title">
        <Image className="pricing-architecture" src="/brand/architecture-blue-hour.webp" alt="" fill preload sizes="100vw" />
        <div className="shell pricing-intro-layout">
          <div>
            <p className="pricing-page-label">Project pricing</p>
            <h1 id="pricing-title">What would you like to improve?</h1>
          </div>
          <p className="pricing-intro-copy">Choose a goal to explore starting prices. After a free call, you’ll get a written scope and quote.</p>
        </div>
        <div className="shell" id="projects">
          <ProjectSelector options={projectOptions} />
        </div>
      </section>

      <section className="shell pricing-project-foot" aria-label="Project pricing terms">
        <p>Prices are in CAD before tax. Hosting, software subscriptions, and payment-processing fees are separate where applicable.</p>
        <details className="pricing-disclosure pricing-small-fix" id="small-fix">
          <summary><span>{projectHelp.name} <span>from {formatCad(projectHelp.price)} CAD</span></span><Plus size={17} aria-hidden="true" /></summary>
          <p>{projectHelp.description}</p>
        </details>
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
