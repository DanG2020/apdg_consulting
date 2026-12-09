import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Code2, Store, Workflow } from "lucide-react";
import { team } from "@/content/team";
import "./pricing.css";

export const metadata: Metadata = {
  title: "Working With Us",
  description: "Build a website, automate work, or develop software with APDG Consulting. Start with a free conversation and get a written scope and quote.",
};

const services = [
  {
    id: "starter", bookmarks: ["websites", "business", "store"], icon: Store,
    title: "Websites & online stores", service: "websites-ecommerce",
    outcome: "Turn more visits into inquiries and orders.",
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
  { title: "Build and hand over", description: "Get a walkthrough so your team can take it from there." },
];

export default function WorkingWithUsPage() {
  const adam = team[0];

  return (
    <div className="working-page">
      <div className="working-start">
        <section className="working-hero" aria-labelledby="working-title">
          <p className="working-label">Working with us</p>
          <h1 id="working-title">Build what your business needs next.</h1>
          <p className="working-intro">We build websites, connect the tools you already use, and create software around the way your team works.</p>
          <div className="working-actions">
            <Link href="/contact" className="button button-dark">Discuss Your Project <ArrowRight size={17} aria-hidden="true" /></Link>
            <a href="#projects">Explore services <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <ul className="working-reassurance" role="list">
            <li><Check size={16} aria-hidden="true" />Free introductory call</li>
            <li><Check size={16} aria-hidden="true" />Written scope and quote</li>
          </ul>
        </section>

        <section className="working-projects working-section" id="projects" aria-labelledby="working-projects-title">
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
          <h2 id="working-support-title">One project or a team you can keep working with.</h2>
          <dl className="working-options">
            <div>
              <dt>One-time build</dt>
              <dd>Agree on the scope and handover up front. Ask about flexible payments for eligible projects.</dd>
            </div>
            <div>
              <dt>Optional ongoing support</dt>
              <dd>Keep the same team for agreed monitoring, maintenance, updates, and future improvements.</dd>
              <dd><Link className="text-link" href="/contact?service=support">Discuss ongoing support <ArrowRight size={15} aria-hidden="true" /></Link></dd>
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
