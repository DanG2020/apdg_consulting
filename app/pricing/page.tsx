import { pageMetadata } from "@/lib/page-metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Store, Workflow } from "lucide-react";
import { team } from "@/content/team";
import { WebsitePurchase } from "@/components/website-purchase";
import { assessmentHref } from "@/content/inquiry";
import { introductoryPricingNote, websitePricing } from "@/content/pricing";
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
    title: "AI automation & integrations", service: "integrations",
    examples: "Connect the tools you already use and scope workflows that reduce manual follow-up or data entry.",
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
  { title: "Launch and hand over", description: "Approve the site and get the agreed launch and handover." },
];

export default function PricingPage() {
  const adam = team[0];
  const plans = [
    {
      name: "Managed Care", price: websitePricing.monthlyCare, purpose: "Keep the essentials working.",
      scope: "Routine technical maintenance, appropriate dependency updates, agreed minor edits, and direct technical support.",
      detail: "Your proposal confirms eligible hosting, availability monitoring, form or booking checks, backups and recovery, and the reporting cadence your setup supports.",
      href: "/contact?service=support&from=pricing", action: "Discuss Managed Care",
    },
    {
      id: "improvement", name: "Growth Partner", price: websitePricing.growthPartner, purpose: "Improve how people find and use your site.",
      scope: "Managed Care plus a monthly analytics review and one agreed, appropriately scoped improvement.",
      detail: "With access, we review search visibility, assist with Google Business Profile, and choose a local SEO or website improvement. Any AI-assisted analysis uses verified data, and we summarize the findings and changes.",
      href: "/contact?service=analytics-ai&from=pricing", action: "Discuss growth support",
    },
    {
      name: "Marketing & Content", price: websitePricing.marketingContent, purpose: "Stay visible through agreed campaigns.",
      scope: "Four branded social posts per month across agreed channels, with a content calendar and captions. Website care is available separately.",
      detail: "The entry scope includes client-approved publishing and basic engagement reporting where channel data is available. Photography, extensive video, ad budgets, advanced campaigns, and additional content are quoted separately.",
      href: "/contact?service=analytics-ai&from=pricing", action: "Discuss Marketing & Content",
    },
  ];

  return (
    <div className="working-page">
      <div className="working-start">
        <section className="working-hero" aria-labelledby="working-title">
          <p className="working-label">Pricing</p>
          <h1 id="working-title">One great website. Two ways to pay.</h1>
          <p className="working-intro">Pay once or spread the cost with Managed Launch. Your quote confirms the scope and total.</p>
          <p className="working-introductory">{introductoryPricingNote}</p>
        </section>

        <div className="working-projects working-section"><WebsitePurchase /></div>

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
            <h2 id="working-support-title">Your business keeps moving after launch.</h2>
            <p>Choose optional care, growth, or marketing support. Your written scope sets out what we handle and how we’ll respond.</p>
          </div>
          <dl className="working-options">
            {plans.map(({ id, name, price, purpose, scope, detail, href, action }) => (
              <div id={id} key={name}>
                <dt>{name}</dt>
                <dd className="working-plan-price">From <strong>{formatCad(price)}</strong>/mo</dd>
                <dd className="working-plan-purpose">{purpose}</dd>
                <dd>{scope}</dd>
                <dd>
                  <details className="working-plan-details">
                    <summary>Scope details<span className="sr-only"> for {name}</span></summary>
                    <p>{detail}</p>
                  </details>
                </dd>
                <dd><Link className="text-link" href={href}>{action} <ArrowRight size={15} aria-hidden="true" /></Link></dd>
              </div>
            ))}
          </dl>
          <p className="working-engagement-terms">{introductoryPricingNote} Monthly prices are in CAD before tax. Your written scope confirms support response expectations, included changes, and any hosting or third-party software fees.</p>
        </div>
      </section>

      <section className="shell working-section" id="projects" aria-labelledby="working-projects-title">
        <div className="working-section-heading">
          <div><h2 id="working-projects-title">Projects we quote individually.</h2><p>Get a written custom quote based on what the project needs to do.</p></div>
          <Link className="text-link" href="/work">See our work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="working-services">
          {services.map(({ id, bookmarks, icon: Icon, title, service, examples, action }) => (
            <article className="working-service" id={id} key={id}>
              {bookmarks.map(bookmark => <span className="working-bookmark" id={bookmark} aria-hidden="true" key={bookmark} />)}
              <span className="working-service-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{examples}</p>
              <Link className="text-link" href={"/contact?service=" + service + "&from=pricing"}>{action} <ArrowRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="shell working-section working-close" aria-labelledby="working-close-title">
        <div className="working-contact">
          <Image src={adam.photo} alt="" width={72} height={72} sizes="(max-width: 540px) 56px, 72px" />
          <div>
            <h2 id="working-close-title">Already have a website?</h2>
            <p>Request a complimentary digital assessment. {adam.name} will help you identify practical improvements to usability, mobile performance, search visibility, forms, booking, or workflows.</p>
          </div>
        </div>
        <Link href={assessmentHref + "&from=pricing"} className="button button-dark">Request a Complimentary Assessment <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
