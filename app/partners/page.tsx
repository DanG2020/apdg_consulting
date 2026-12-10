import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Action } from "@/components/site";
import "../demos/demo-directory.css";

export const metadata: Metadata = {
  title: "Referral Partners",
  description: "Introduce a business to APDG Consulting for help with websites, ecommerce, software, and automation.",
};

const steps = [
  { name: "Make an introduction", copy: "With the business owner’s permission, connect us directly or share the link APDG provides. A demo can help them picture what they want to build." },
  { name: "We scope the project", copy: "APDG talks with the owner, explains possible next steps, and agrees on any proposal directly with their business." },
  { name: "We review the referral", copy: "Eligible introductions may qualify for compensation under agreed terms. We confirm attribution, project eligibility, and collected revenue before approving any payment." },
];

export default function PartnersPage() {
  return <>
    <section className="demo-directory-hero partners-hero">
      <div className="shell demo-directory-intro">
        <h1>Referral partners</h1>
        <div>
          <p>Know a business that could use better technology? Introduce them to APDG. We help owners make practical decisions about websites, ecommerce, and software.</p>
          <Action href="/contact?intent=partner">Ask About Becoming a Partner</Action>
        </div>
      </div>
    </section>
    <section className="shell partners-content" aria-labelledby="partners-process">
      <div className="partners-brief">
        <h2 id="partners-process">How it works</h2>
        <p>We work with business advisors, creative teams, and others who know local business owners and are comfortable making a direct introduction.</p>
        <Link href="/demos" className="text-link">Explore the Demos <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
      <ol className="partners-steps">
        {steps.map((step) => <li key={step.name}><h3>{step.name}</h3><p>{step.copy}</p></li>)}
      </ol>
    </section>
    <section className="shell partners-disclosure" aria-labelledby="partners-disclosure-title">
      <h2 id="partners-disclosure-title">Disclosing a referral</h2>
      <p>Tell the business owner if you may be compensated for introducing them. Ask before you share their contact details. Introductions are for APDG technology services.</p>
      <p>A partner link can save a first-party referral code for up to 30 days, so APDG can recognize the introduction if the business chooses to get in touch.</p>
    </section>
  </>;
}
