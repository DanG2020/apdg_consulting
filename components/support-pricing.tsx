"use client";

import { Check, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { annualBillingMonths, formatCad, supportPlans } from "@/content/pricing";

export function SupportPricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <div className="pricing-care-heading">
        <div>
          <h2 id="pricing-support-title">Ongoing support</h2>
          <p>Optional care after launch or for an existing setup we’ve reviewed. Prices are in CAD before tax.</p>
        </div>
        <div className="pricing-billing">
          <fieldset>
            <legend className="sr-only">Support billing period</legend>
            <label><input className="sr-only" type="radio" name="support-billing" checked={!annual} onChange={() => setAnnual(false)} /><span>Monthly</span></label>
            <label><input className="sr-only" type="radio" name="support-billing" checked={annual} onChange={() => setAnnual(true)} /><span>Annual</span></label>
          </fieldset>
          <p>Prepay for 12 months at the price of {annualBillingMonths}.</p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {annual ? "Prepaid annual" : "Monthly"} prices in Canadian dollars. {supportPlans.map((plan) => `${plan.name} ${formatCad(annual ? plan.price * annualBillingMonths : plan.price)}`).join(". ")}
      </p>
      <div className="pricing-care-grid">
        {supportPlans.map((plan) => (
          <article className="pricing-care-card" key={plan.id}>
            <header><h3>{plan.name}</h3><p>{plan.description}</p></header>
            <p className="pricing-card-price"><strong>{formatCad(annual ? plan.price * annualBillingMonths : plan.price)}</strong><span> / {annual ? "year" : "month"}</span></p>
            <p className="pricing-card-allowance">{plan.allowanceMinutes === 60 ? "1 hour" : `${plan.allowanceMinutes} min`} of changes per month</p>
            <ul className="pricing-card-features">
              {plan.features.map((feature) => <li key={feature}><Check size={14} aria-hidden="true" />{feature}</li>)}
            </ul>
            <p className="pricing-card-response">{plan.response}</p>
            <Link href="/contact?service=support" className="pricing-care-link">Ask About {plan.name}<ArrowUpRight size={15} aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
    </>
  );
}
