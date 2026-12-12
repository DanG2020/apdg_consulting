import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { ArrowRight, Plus } from "lucide-react";
import { demoIndustries, industryDemos } from "@/content/demos";
import "./partners.css";

export const metadata = pageMetadata("/partners", "Referral Partners", "Introduce a business to APDG Consulting and explore how eligible referrals could earn a commission.");

const partnerInquiry = "/contact?intent=partner";
const money = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});
const exampleRevenue = [800, 1_500, 3_000];

const steps = [
  { name: "Join", copy: "Tell us who you work with. Once approved, you’ll receive a referral link to share." },
  { name: "Introduce", copy: "Share an APDG demo using your link or make a direct introduction with the business owner’s permission." },
  { name: "Earn", copy: "Once the client pays for an eligible first project, APDG reviews the referral and pays any approved commission under your agreed terms." },
];

const questions = [
  {
    question: "Which referrals qualify?",
    answer: "We review introductions to new APDG clients who sign and pay for an eligible first project. Existing clients, active prospects, duplicates, and self-referrals are excluded. APDG confirms eligibility under your agreed terms.",
  },
  {
    question: "Which payments count?",
    answer: "The proposed rate applies to eligible payments collected for the first project in Canadian dollars. Taxes, refunds, credits, ongoing care, subscriptions, software licences, and third-party charges are excluded.",
  },
  {
    question: "How do I share a referral?",
    answer: "Tell the owner you may receive a referral fee and get their permission before sharing their contact details. Make an introduction directly or use your APDG link, which can record the referral for up to 30 days.",
  },
];

export default function PartnersPage() {
  return <>
    <section className="partner-hero" aria-labelledby="partner-title">
      <div className="partner-hero-image">
        <Image src="/brand/architecture-blue-hour.webp" alt="" fill sizes="(max-width: 760px) 100vw, 82vw" fetchPriority="high" />
      </div>
      <div className="shell partner-hero-copy">
        <p className="partner-kicker">APDG Referral Program</p>
        <h1 id="partner-title">Good connections deserve good rewards.</h1>
        <p>Know a business that needs a better website or custom software? Introduce them to APDG and you could earn a commission when they pay for an eligible first project.</p>
        <Link className="button button-accent" href={partnerInquiry}>Become a Referral Partner <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section className="shell partner-section partner-earnings" aria-labelledby="partner-earnings">
      <div className="partner-section-intro">
        <h2 id="partner-earnings">What a referral could earn</h2>
        <p>We’re proposing <strong>10% of eligible revenue collected on the first project.</strong> These examples are in CAD. Actual commissions depend on eligibility and agreed terms.</p>
      </div>
      <table className="partner-examples" aria-label="Illustrative referral earnings in Canadian dollars">
        <thead><tr><th scope="col">Eligible revenue</th><th scope="col">Proposed commission</th></tr></thead>
        <tbody>{exampleRevenue.map((revenue) =>
          <tr key={revenue}><td>{money.format(revenue)}</td><td>{money.format(revenue / 10)}</td></tr>
        )}</tbody>
      </table>
    </section>

    <section className="partner-process" aria-labelledby="partner-process">
      <div className="shell partner-section">
        <h2 id="partner-process">How it works</h2>
        <ol className="partner-steps" role="list">
          {steps.map(({ name, copy }, index) =>
            <li key={name}>
              <span className="partner-step-count" aria-hidden="true">0{index + 1}</span>
              <h3>{name}</h3>
              <p>{copy}</p>
            </li>
          )}
        </ol>
        <Link className="text-link partner-introduction" href="/contact?intent=partner&for=introduction">Make an introduction <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>

    <section className="shell partner-section" aria-labelledby="partner-demos">
      <div className="partner-section-intro">
        <h2 id="partner-demos">Give them something to try</h2>
        <p>Show a business owner how an online order, checkout, or appointment could work. Each demo is a fictional, interactive concept.</p>
      </div>
      <div className="partner-demos">
        {demoIndustries.map((industry) => {
          const demo = industryDemos[industry];
          return <Link key={industry} href={`/demos/${industry}`} className="partner-demo" aria-labelledby={`partner-demo-${industry}`}>
            <div className="partner-demo-image">
              <Image src={demo.image} alt="" fill sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, (max-width: 1270px) 30vw, 380px" />
            </div>
            <div className="partner-demo-label">
              <div>
                <h3 id={`partner-demo-${industry}`}>{demo.industry} demo</h3>
                <p translate="no">{demo.brand}</p>
              </div>
              <ArrowRight size={20} aria-hidden="true" />
            </div>
          </Link>;
        })}
      </div>
    </section>

    <section className="shell partner-section partner-questions" aria-labelledby="partner-questions">
      <h2 id="partner-questions">Referral questions</h2>
      <div>
        {questions.map(({ question, answer }) =>
          <details key={question} className="partner-question">
            <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        )}
      </div>
    </section>

    <section className="partner-invite" aria-labelledby="partner-invite">
      <div className="shell partner-invite-inner">
        <div>
          <h2 id="partner-invite">Know someone we can help?</h2>
          <p>Tell us about the businesses you work with. We’ll go over the program and confirm terms with you before you start sharing links.</p>
        </div>
        <Link className="button button-accent" href={partnerInquiry}>Become a Referral Partner <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  </>;
}
