"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { annualBillingMonths, formatCad, supportPlans } from "@/content/pricing";

export function SupportPricing() {
  const [annual, setAnnual] = useState(false);
  const period = annual ? "year" : "month";

  return <>
    <div className="support-heading">
      <div><h2>Ongoing support</h2><p>For projects we build and existing setups we’ve reviewed. Prices in CAD before tax.</p></div>
      <div className="billing-control">
        <div className="billing-switch" role="group" aria-label="Billing period">
          <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
          <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Yearly</button>
        </div>
        <p>Save two months when you prepay yearly.</p>
      </div>
    </div>
    <p className="sr-only" aria-live="polite">Showing {annual ? "prepaid annual" : "monthly"} prices in Canadian dollars.</p>
    <div className="support-grid">
      {supportPlans.map((plan) => {
        const featured = plan.id === "website-support";
        const annualTotal = plan.price * annualBillingMonths;

        return <article className={`support-card${featured ? " support-card-featured" : ""}`} key={plan.id}>
          <header><h3>{plan.name}</h3><p>{plan.description}</p></header>
          <div className="support-price">
            <strong>{formatCad(annual ? annualTotal : plan.price)}</strong><span> / {period}</span>
            <p>{annual ? "Billed once for 12 months" : `Or ${formatCad(annualTotal)} prepaid yearly`}</p>
          </div>
          <p className="support-allowance">{plan.allowanceMinutes === 60 ? "1 hour" : `${plan.allowanceMinutes} min`} of changes / month</p>
          <ul className="check-list support-features">
            {plan.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
          </ul>
          <div className="support-card-footer">
            <p>{plan.response}</p>
            <Link href="/contact?service=support" className={`button ${featured ? "button-dark" : "button-outline"}`}>Ask About {plan.name}</Link>
          </div>
        </article>;
      })}
    </div>
  </>;
}
