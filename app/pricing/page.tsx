import type { Metadata } from "next";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { Action, ProjectCallout } from "@/components/site";
import { SupportPricing } from "@/components/support-pricing";
import { company } from "@/content/company";
import { formatCad, pricingFaqs, projectHelp, projects, supportPlans } from "@/content/pricing";

export const metadata: Metadata = { title: "Pricing", description: "Website, software, and integration project pricing and ongoing technical care from $50 CAD per month." };

export default function PricingPage() {
  return <>
    <section className="pricing-intro">
      <div className="shell pricing-hero">
        <div>
          <p className="eyebrow">Pricing</p>
          <h1>A clear quote. A team that stays.</h1>
          <p>Start with a fixed-scope project. Keep APDG available for maintenance and small changes when you need us.</p>
          <div className="pricing-hero-actions"><Action href="#support">Explore Support Plans</Action><Action href="#projects" secondary>See Project Pricing</Action></div>
        </div>
        <aside className="pricing-start">
          <p className="eyebrow">Ongoing care from</p>
          <p className="pricing-start-number"><strong>{formatCad(supportPlans[0].price)}</strong><span> CAD / month</span></p>
          <p>Optional care for websites, stores, and supported software.</p>
        </aside>
      </div>
    </section>
    <section className="shell section" id="support">
      <SupportPricing />
      <div className="support-policy">
        <div><h3>One direct contact</h3><p>Email the same team that supports your setup. Hours are {company.supportHours}.</p></div>
        <div><h3>Time and response</h3><p>Unused hours reset monthly. Reply targets apply to the first response. We schedule the work with you from there.</p></div>
        <div><h3>Separate costs</h3><p>Hosting and software fees are separate. We quote larger changes and existing issues before starting work.</p></div>
      </div>
    </section>
    <section className="service-band" id="projects">
      <div className="shell section">
        <div className="section-head"><div><h2>One-time projects</h2><p>Starting prices in CAD, before applicable taxes. We confirm scope and price before work begins.</p></div></div>
        <div className="small-fix">
          <div><h3>{projectHelp.name}</h3><p>{projectHelp.description}</p></div>
          <div><strong>From {formatCad(projectHelp.price)} CAD</strong><Link className="text-link" href="/contact">Ask About a Small Fix</Link></div>
        </div>
        <div className="pricing-grid">
          {projects.map((project) => <article className="price-card project-price-card" key={project.id}>
            <h3>{project.name}</h3><p>{project.description}</p>
            <div className="price">{project.price === null ? <strong>Custom quote</strong> : <><span>Starting at</span><strong>{formatCad(project.price)}</strong><span> CAD</span></>}</div>
            <ul className="check-list pricing-checks">{project.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
            <p className="fine-print">{project.note}</p>
            <Action secondary>Discuss Your Project</Action>
          </article>)}
        </div>
      </div>
    </section>
    <section className="shell section faq-section">
      <h2>Common questions</h2>
      <div>{pricingFaqs.map(({ question, answer }) => <details className="faq-item" key={question}><summary>{question}<Plus size={19} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
    </section>
    <ProjectCallout />
  </>;
}
