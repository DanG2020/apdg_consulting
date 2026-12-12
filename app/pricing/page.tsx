import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingClose, MarketingHero, MarketingQuestions } from "@/components/marketing";
import { TextLink } from "@/components/site";

export const metadata: Metadata = {
  title: "Working With Us",
  description: "Understand APDG’s project quotes, eligible installment arrangements, ownership, handover, and optional ongoing support.",
  alternates: { canonical: "/pricing" },
};

const questions = [
  { question: "Do I need a new website?", answer: "We can work with a site you already have. We’ll check its condition and access first, then explain which changes are practical and what a rebuild would solve." },
  { question: "Can you work with my existing systems?", answer: "Yes, where the tools support the connection and you can grant the necessary access. We can scope a standalone integration, automation, or software project." },
  { question: "Do I own my website and domain?", answer: "Your proposal will say what belongs to you, what gets transferred and when, and which platform or third-party licences apply. We’ll also agree on domain registration and access before proceeding." },
  { question: "Do I have to pay monthly?", answer: "A one-time project is available without a care plan. If you choose installments, your written agreement will show the end date, any care charges, and your options when payments end." },
  { question: "What does ongoing support include?", answer: "We agree on which systems we’ll maintain, what we’ll check, how to request help, and what response to expect. Larger changes are scoped separately." },
  { question: "Can you manage our marketing?", answer: "We can scope help with website improvements, local visibility, and reporting. Campaigns, advertising, content production, and social media are individually scoped where appropriate." },
  { question: "How do project payments work?", answer: "You’ll receive the total project quote, deposit or milestone amounts, and payment dates before you commit. Where installments are available, we’ll also spell out the schedule and any separate care fee." },
  { question: "What happens after launch?", answer: "We’ll review the agreed deliverables and walk your team through handover. If you’d like ongoing help, we’ll agree on responsibilities and how to request support." },
];

export default function WorkingWithUsPage() {
  return <>
    <MarketingHero label="Working With Us" title="Know what you’re buying and who’s behind it.">
      <p>Start with a free introductory conversation. We’ll put the scope, total cost, and responsibilities in writing before you decide.</p>
      <Link className="button button-dark" href="/contact">Discuss Your Project <ArrowRight aria-hidden="true" size={17} /></Link>
    </MarketingHero>

    <section className="shell market-section" id="projects" aria-labelledby="project-options">
      <header className="market-section-head"><div><h2 id="project-options">Two ways to start a project.</h2><p>Choose a payment arrangement based on the project and what works for your business.</p></div><TextLink href="/services">Explore Solutions <ArrowRight aria-hidden="true" size={16} /></TextLink></header>
      <div className="market-case-grid market-commercial">
        <article id="starter">
          <span id="websites" className="market-bookmark" aria-hidden="true" /><span id="business" className="market-bookmark" aria-hidden="true" /><span id="store" className="market-bookmark" aria-hidden="true" />
          <h3>Own It Upfront</h3>
          <p>Pay the agreed project price upfront or at defined milestones. Get the deliverables and handover in your scope, with the option to add care after launch.</p>
        </article>
        <article>
          <h3>Launch With Us</h3>
          <p>Eligible projects may start with a smaller initial payment and scheduled installments. The proposal identifies any care included during the payment period and any separate charges.</p>
        </article>
      </div>
      <p className="market-contract-note">Your proposal shows the total build cost, payment dates and duration, any monthly care charges, ownership and access, end-of-term options, cancellation, and handover.</p>
    </section>

    <section className="market-tint" id="support" aria-labelledby="ongoing-title">
      <div className="shell market-section market-split">
        <div><h2 id="ongoing-title">Keep a team that knows your setup.</h2><p className="market-intro">Choose ongoing help when it’s useful. We can also work with a website or business system you already have.</p><TextLink href="/contact?service=support">Discuss Ongoing Care <ArrowRight size={16} aria-hidden="true" /></TextLink></div>
        <dl className="market-ledger">
          <div><dt>Ongoing care</dt><dd>Agree on availability checks, maintenance, content updates, and who responds when an issue comes up.</dd></div>
          <div id="improvement"><dt>Continuous improvement</dt><dd>Use verified data to find what customers struggle with. Scope reporting, marketing, or website changes around the priorities you agree on.</dd></div>
          <div id="integration"><span id="automation" className="market-bookmark" aria-hidden="true" /><span id="small-fix" className="market-bookmark" aria-hidden="true" /><span id="custom" className="market-bookmark" aria-hidden="true" /><span id="software" className="market-bookmark" aria-hidden="true" /><span id="dashboard" className="market-bookmark" aria-hidden="true" /><dt>Software & automation</dt><dd>Ask about connecting tools, replacing a manual workflow, or building a new feature as a separate project.</dd></div>
        </dl>
      </div>
    </section>

    <MarketingQuestions id="working-questions" title="Before you get started." questions={questions} />
    <MarketingClose>Adam will help clarify what you need and what belongs in the first proposal.</MarketingClose>
  </>;
}
