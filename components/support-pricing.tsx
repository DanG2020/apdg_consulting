import { ArrowUpRight, Check, Plus } from "lucide-react";
import Link from "next/link";
import { company } from "@/content/company";
import { formatCad, supportPlans } from "@/content/pricing";

export function SupportPricing() {
  return (
    <>
      <div className="pricing-care-heading">
        <h2 id="pricing-support-title">Ongoing support</h2>
        <p><strong>Optional support after launch.</strong> Keep working with the same team for agreed maintenance, improvements, and technical guidance.</p>
      </div>
      <div className="pricing-care-grid">
        {supportPlans.map((plan) => (
          <article className="pricing-care-card" key={plan.id}>
            <div className="pricing-care-face">
              <header>
                <h3>{plan.name}</h3>
                <p className="pricing-card-intro">{plan.description}</p>
                <p className="pricing-card-price">
                  {plan.startsAt && <span>From </span>}<strong>{formatCad(plan.price)}</strong> CAD/month
                </p>
              </header>
              <ul className="pricing-card-features">
                {plan.features.map((feature) => <li key={feature}><Check size={15} aria-hidden="true" /><span>{feature}</span></li>)}
              </ul>
              <Link href="/contact?service=support" className="pricing-care-link">Ask About {plan.name}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <details className="pricing-disclosure">
              <summary>Scope and response time<span className="sr-only"> for {plan.name}</span><Plus size={17} aria-hidden="true" /></summary>
              <p>{plan.scope}</p>
              <p><strong>{plan.startsAt ? `Up to ${plan.allowanceMinutes / 60} hours of scheduled work` : `${plan.allowanceMinutes} minutes of small changes`} per month.</strong> {plan.response}.</p>
            </details>
          </article>
        ))}
      </div>
      <details className="pricing-disclosure pricing-care-terms">
        <summary>Shared terms and exclusions<Plus size={17} aria-hidden="true" /></summary>
        <dl>
          <div><dt>Coverage and response</dt><dd>We review your setup before taking it on. Support hours are {company.supportHours}. Reply targets are for the first response. We schedule the work with you from there.</dd></div>
          <div><dt>Allowances and extra work</dt><dd>Unused time resets each billing month. We quote work beyond the allowance, larger changes, and existing issues separately and get your approval before starting.</dd></div>
          <div><dt>Billing and fees</dt><dd>Prices are in CAD before tax. Annual billing is available by request at standard rates. Hosting and other third-party fees are separate unless your agreement includes them in writing.</dd></div>
        </dl>
      </details>
    </>
  );
}
