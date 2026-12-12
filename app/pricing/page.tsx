import { pageMetadata } from "@/lib/page-metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Code2, Store, Workflow } from "lucide-react";
import { team } from "@/content/team";
import { WebsitePurchase } from "@/components/website-purchase";
import { getPricingPreview } from "@/content/pricing-preview";
import { typicalWebsiteDelivery } from "@/content/project-delivery";
import { formatCad } from "@/lib/cad";
import "./pricing.css";

export const metadata = pageMetadata("/pricing", "Pricing", "Compare two ways to pay for an APDG website, explore optional ongoing support, and request a written quote for your project.");

const services = [
  {
    id: "starter", bookmarks: ["websites", "business", "store"], icon: Store,
    title: "Ecommerce", service: "websites-ecommerce",
    examples: "Online stores with the catalog, checkout, and integrations your business needs.",
    action: "Request an ecommerce quote",
  },
  {
    id: "integration", bookmarks: ["automation", "small-fix"], icon: Workflow,
    title: "Automation & integrations", service: "integrations",
    examples: "Connect the tools you already use and reduce manual follow-up or data entry.",
    action: "Request an automation quote",
  },
  {
    id: "custom", bookmarks: ["software", "dashboard"], icon: Code2,
    title: "Custom software", service: "custom-software",
    examples: "Internal dashboards, client portals, and applications tailored to your team.",
    action: "Request a software quote",
  },
];

const steps = [
  { title: "Talk it through", description: "Tell us what you’d like to change." },
  { title: "Get a written proposal", description: "Review scope, cost, and timing before you decide." },
  { title: "Launch and hand over", description: "Approve the site, then choose whether you’d like ongoing care." },
];

export default function PricingPage() {
  const adam = team[0];
  const preview = getPricingPreview();
  const plans = [
    {
      name: "Managed Care", price: preview?.monthlyCare,
      scope: "Website monitoring, key customer-journey checks, routine technical upkeep, agreed content updates, and direct support.",
      href: "/contact?service=support", action: "Discuss Managed Care",
    },
    {
      id: "improvement", name: "Growth Partner", price: preview?.growthPartner,
      scope: "Managed Care plus analytics, reviewed AI-assisted insights, local search support, and agreed website improvements.",
      href: "/contact?service=analytics-ai", action: "Discuss growth support",
    },
    {
      name: "Marketing & Content", price: preview?.marketingContent,
      scope: "Content planning, social media assistance, approved publishing, and campaign support within an agreed scope.",
      href: "/contact?service=analytics-ai", action: "Discuss content and campaigns",
    },
  ];

  return (
    <div className="working-page">
      <div className="working-start">
        <section className="working-hero" aria-labelledby="working-title">
          <p className="working-label">Pricing</p>
          <h1 id="working-title">One great website. Two ways to get started.</h1>
          <p className="working-intro">Pay for the build as a project or spread the cost with Managed Launch. Every website starts with a written scope and quote.</p>
          <div className="working-actions">
            <a href="#website-purchase" className="button button-dark">Compare website options <ArrowDown size={17} aria-hidden="true" /></a>
            <Link href="/contact">Start a Project <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className="working-reassurance" role="list">
            <li><Check size={16} aria-hidden="true" />Free introductory call</li>
          </ul>
        </section>

        <div className="working-projects working-section"><WebsitePurchase preview={preview} /></div>

        <aside className="working-steps" aria-labelledby="working-steps-title">
          <Image className="working-architecture" src="/brand/architecture-blue-hour.webp" alt="" fill sizes="(max-width: 740px) 94vw, (max-width: 1250px) 45vw, 565px" />
          <div className="working-steps-content">
            <h2 id="working-steps-title">What happens next</h2>
            <ol role="list">
              {steps.map(({ title, description }, index) => (
                <li key={title}>
                  <span className="working-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div><strong>{title}</strong><p>{description}</p></div>
                </li>
              ))}
            </ol>
            <p className="working-delivery"><strong>{typicalWebsiteDelivery} illustrated for a standard website.</strong> Timing confirmed during discovery.</p>
            <Link className="text-link" href="/process#process-details">See the project timeline <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>

      <section className="working-engagements" id="support" aria-labelledby="working-support-title">
        <div className="shell working-section working-engagement-layout">
          <div>
            <h2 id="working-support-title">Optional support after launch.</h2>
            <p>Keep the same team for the work you’d like us to handle. We’ll agree on responsibilities and response expectations in writing.</p>
            <p>Advertising budgets, advanced integrations, and extensive content production are quoted separately.</p>
          </div>
          <dl className="working-options">
            {plans.map(({ id, name, price, scope, href, action }) => (
              <div id={id} key={name}>
                <dt>{name}</dt>
                {price !== undefined && <dd className="working-plan-price">From <strong>{formatCad(price)}</strong>/mo</dd>}
                <dd>{scope}</dd>
                <dd><Link className="text-link" href={href}>{action} <ArrowRight size={15} aria-hidden="true" /></Link></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell working-section" id="projects" aria-labelledby="working-projects-title">
        <div className="working-section-heading">
          <div><h2 id="working-projects-title">Projects we quote individually.</h2><p>Pricing depends on what you need the system to do.</p></div>
          <Link className="text-link" href="/work">See our work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="working-services">
          {services.map(({ id, bookmarks, icon: Icon, title, service, examples, action }) => (
            <article className="working-service" id={id} key={id}>
              {bookmarks.map(bookmark => <span className="working-bookmark" id={bookmark} aria-hidden="true" key={bookmark} />)}
              <span className="working-service-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{examples}</p>
              <Link className="text-link" href={"/contact?service=" + service}>{action} <ArrowRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="shell working-section working-close" aria-labelledby="working-close-title">
        <div className="working-contact">
          <Image src={adam.photo} alt="" width={72} height={72} sizes="(max-width: 540px) 56px, 72px" />
          <div>
            <h2 id="working-close-title">Start with a conversation.</h2>
            <p>{adam.name} will help you figure out what to tackle first.</p>
          </div>
        </div>
        <Link href="/contact" className="button button-dark">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
