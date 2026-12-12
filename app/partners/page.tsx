import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DemoCards } from "@/components/demo-cards";
import { MarketingClose, MarketingQuestions } from "@/components/marketing";
import { TextLink } from "@/components/site";

export const metadata: Metadata = {
  title: "Referral Partners",
  description: "Introduce Ontario businesses to APDG for websites, software, and ongoing support. Learn how the proposed referral commission works.",
  alternates: { canonical: "/partners" },
};

const interest = "/contact?intent=partner";
const introduction = "/contact?intent=partner&for=introduction";

const steps = [
  { title: "Agree on the terms", copy: "Tell us who you work with. If the program is a fit, we’ll review the written terms with you and provide a referral link." },
  { title: "Make a warm introduction", copy: "Disclose the potential referral fee and get permission. Then connect us directly or invite the owner to contact APDG through your link." },
  { title: "APDG reviews and pays", copy: "We verify the introduction and eligibility. If the new client signs and pays for an eligible first project, APDG reviews the cleared payment, approves any commission, and pays it manually under the written terms." },
];

const questions = [
  {
    question: "When is a referral eligible?",
    answer: "APDG reviews the introduction, confirms who made it, and checks that the business is a new, eligible prospect. Existing clients, active prospects, duplicate introductions, and self-referrals are excluded. Commission becomes payable only after APDG reviews an eligible first-project payment that has cleared and approves it under the written terms.",
  },
  {
    question: "Which payments count?",
    answer: "The proposed commission applies to eligible first-project revenue actually collected in Canadian dollars. The base excludes taxes, third-party charges, licences, ongoing care and subscriptions, credits, refunds, and amounts still unpaid or in dispute.",
  },
  {
    question: "When and how are commissions paid?",
    answer: "APDG checks the client’s cleared payments and any adjustments before approving the amount. Approved commissions are paid manually on the schedule in your written terms. Refunds and credits can reduce the eligible amount.",
  },
  {
    question: "What do I disclose before referring someone?",
    answer: <><p>Make any potential compensation clear beside the recommendation. You could say, “I may receive a referral fee if you hire APDG Consulting.” Get the owner’s permission before sharing contact details, and follow the applicable rules for promotional messages.</p><p><a href="https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/influencer-marketing-and-competition-act" className="text-link">Competition Bureau disclosure guidance</a> · <a href="https://crtc.gc.ca/eng/com500/faq500.htm" className="text-link">CRTC guidance on referral messages</a></p></>,
  },
  {
    question: "Can an accountant or another regulated professional participate?",
    answer: <><p>Check your professional, independence, employer, and client obligations before referring. Some engagements prohibit a fee. Others require advance written disclosure, documented consent, or safeguards. APDG pays compensation only where the applicable rules and written partner terms allow it. This program is for technology projects and excludes patient referrals.</p><p><a href="https://assets.cpaontario.ca/protecting-the-public/governance/pdfs/cpa-ontario-members-handbook.pdf#page=562" className="text-link">CPA Ontario’s rules on commissions</a></p></>,
  },
];

export default function PartnersPage() {
  return <>
    <section className="market-hero" aria-labelledby="partner-title">
      <div className="shell market-hero-inner market-partner-hero">
        <div>
          <p className="market-label">APDG Referral Partners</p>
          <h1 id="partner-title">A technology team you can recommend.</h1>
          <p className="market-intro">Introduce a business owner to a team that can scope the work, build it, and offer support after launch. You stay focused on the work they already trust you to do.</p>
          <div className="market-actions">
            <Link href={interest} className="button button-dark">Express Interest <ArrowRight size={17} aria-hidden="true" /></Link>
            <TextLink href={introduction}>Make an Introduction <ArrowRight size={16} aria-hidden="true" /></TextLink>
          </div>
        </div>
        <aside className="market-partner-terms" aria-labelledby="partner-commission">
          <p className="market-label">Proposed commission</p>
          <h2 id="partner-commission">10%</h2>
          <p>Of eligible first-project revenue APDG actually collects, subject to approved written program terms.</p>
          <p className="market-partner-example">For illustration, <strong>CA$2,000</strong> in eligible collected revenue would mean a <strong>CA$200</strong> commission at the proposed rate.</p>
        </aside>
      </div>
    </section>

    <section className="shell market-section market-split" aria-labelledby="partner-fit">
      <div><h2 id="partner-fit">Who it’s for.</h2><p className="market-intro">People whose clients already ask them for trusted recommendations.</p></div>
      <dl className="market-ledger">
        <div><dt>Business advisors</dt><dd>Consultants and accountants who see where a website or a manual workflow is holding a client back. Participation depends on your professional obligations.</dd></div>
        <div><dt>Creative professionals</dt><dd>Photographers and designers whose clients need a website or store to put their creative work to use.</dd></div>
        <div><dt>Complementary agencies</dt><dd>Small agencies and service providers whose clients need software, integrations, or technical care outside their scope.</dd></div>
      </dl>
    </section>

    <section className="market-tint" aria-labelledby="partner-steps">
      <div className="shell market-section">
        <header className="market-section-head"><h2 id="partner-steps">How an introduction works.</h2></header>
        <ol className="market-process" role="list">
          {steps.map(({ title, copy }, index) => <li key={title}>
            <span className="market-label" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{copy}</p>
          </li>)}
        </ol>
        <p className="market-contract-note">Have a business in mind? Share the opportunity in general terms until the owner agrees to the introduction. Include business details only.</p>
      </div>
    </section>

    <section className="shell market-section" aria-labelledby="partner-demos">
      <header className="market-section-head"><div><h2 id="partner-demos">Give them something to try.</h2><p>Use these fictional demos to explain what APDG can build. Approved partners can share them through their own referral links.</p></div></header>
      <DemoCards />
    </section>

    <MarketingQuestions id="partner-questions" title="Referral terms at a glance." questions={questions} />
    <MarketingClose title="Let’s talk about working together." href={interest} action="Express Interest">Tell us who you work with and what your clients often need. We’ll discuss whether the program fits and review the terms with you.</MarketingClose>
  </>;
}
