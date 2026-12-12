import { pageMetadata } from "@/lib/page-metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Code2, Store, Workflow } from "lucide-react";
import { team } from "@/content/team";
import { WebsitePurchase } from "@/components/website-purchase";
import { formatPreviewCad, getPricingPreview } from "@/content/pricing-preview";
import "./pricing.css";

export const metadata = pageMetadata("/pricing", "Working With Us", "Compare project ownership and eligible managed launch arrangements. Ask about optional digital care and growth services.");

const services = [
  {
    id: "starter", bookmarks: ["websites", "business", "store"], icon: Store,
    title: "Websites & online stores", service: "websites-ecommerce",
    outcome: "Give customers an easy way to get in touch or buy online.",
    examples: "Business websites, redesigns, and Shopify stores.",
    action: "Discuss a website or store",
  },
  {
    id: "integration", bookmarks: ["automation", "small-fix"], icon: Workflow,
    title: "Automation & integrations", service: "integrations",
    outcome: "Spend less time copying information between tools.",
    examples: "Route inquiries to your CRM or automate a recurring report.",
    action: "Discuss an automation",
  },
  {
    id: "custom", bookmarks: ["software", "dashboard"], icon: Code2,
    title: "Custom software", service: "custom-software",
    outcome: "Give your team one place to do its work.",
    examples: "Internal dashboards, client portals, and approval workflows.",
    action: "Discuss a custom tool",
  },
];

const steps = [
  { title: "Talk it through", description: "Tell us what’s getting in the way." },
  { title: "Get a written quote", description: "Review the scope and cost before you decide." },
  { title: "Launch and hand over", description: "Get a walkthrough and decide whether you’d like ongoing help." },
];

export default function WorkingWithUsPage() {
  const adam = team[0];
  const preview = getPricingPreview();

  return (
    <div className="working-page">
      <div className="working-start">
        <section className="working-hero" aria-labelledby="working-title">
          <p className="working-label">Working with us</p>
          <h1 id="working-title">Build what your business needs next.</h1>
          <p className="working-intro">We build websites, connect your tools, and develop custom software. Start with a written scope and quote, then choose whether you’d like support after launch.</p>
          <div className="working-actions">
            <Link href="/contact" className="button button-dark">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></Link>
            <a href="#website-purchase">Compare website options <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <ul className="working-reassurance" role="list">
            <li><Check size={16} aria-hidden="true" />Free introductory call</li>
            <li><Check size={16} aria-hidden="true" />Written scope and quote</li>
          </ul>
        </section>

        <div className="working-projects working-section">
          <WebsitePurchase />
          <section id="projects" aria-labelledby="working-projects-title">
            <div className="working-section-heading">
              <h2 id="working-projects-title">What we can build for you</h2>
              <Link className="text-link" href="/work">See our work <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="working-services">
              {services.map(({ id, bookmarks, icon: Icon, title, service, outcome, examples, action }) => (
                <article className="working-service" id={id} key={id}>
                  {bookmarks.map(bookmark => <span className="working-bookmark" id={bookmark} aria-hidden="true" key={bookmark} />)}
                  <span className="working-service-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p className="working-outcome">{outcome}</p>
                  <p>{examples}</p>
                  <Link className="text-link" href={`/contact?service=${service}`}>{action} <ArrowRight size={15} aria-hidden="true" /></Link>
                </article>
              ))}
            </div>
          </section>
        </div>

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
          </div>
        </aside>
      </div>

      <section className="working-engagements" id="support" aria-labelledby="working-support-title">
        <div className="shell working-section working-engagement-layout">
          <div>
            <h2 id="working-support-title">Optional support after launch.</h2>
            <p>Choose the responsibilities you’d like us to handle. We’ll set out what’s included in writing.</p>
          </div>
          <dl className="working-options">
            <div>
              <dt>Managed Care</dt>
              <dd>Optional monitoring, maintenance, help when an issue comes up, and defined updates. We agree on what’s covered and how we’ll respond.</dd>
              {preview && <dd>Proposed from {formatPreviewCad(preview.monthlyCare)}/month.</dd>}
              <dd><Link className="text-link" href="/contact?service=support">Discuss ongoing care <ArrowRight size={15} aria-hidden="true" /></Link></dd>
            </div>
            <div id="improvement">
              <dt>Growth Partner</dt>
              <dd>Review how customers find you, where they get stuck, and which website changes are worth making.</dd>
              {preview && <dd>Proposed {formatPreviewCad(preview.growthPartner[0])}–{formatPreviewCad(preview.growthPartner[1])}/month, depending on scope.</dd>}
            </div>
            <div>
              <dt>Social and Content</dt>
              <dd>Agree on specific content, channels, and campaign deliverables. Ecommerce, custom marketing, and software are individually quoted.</dd>
              {preview && <dd>Proposed {formatPreviewCad(preview.socialAndContent[0])}–{formatPreviewCad(preview.socialAndContent[1])}/month, depending on deliverables.</dd>}
            </div>
          </dl>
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
