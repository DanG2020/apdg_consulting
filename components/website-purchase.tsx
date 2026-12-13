import Link from "next/link";
import { Check } from "lucide-react";
import { PaymentTimeline } from "@/components/payment-timeline";
import { websitePricing } from "@/content/pricing";
import { formatCad } from "@/lib/cad";

const websiteDeliverables = [
  "Business-tailored, mobile-first design",
  "Foundational SEO and analytics setup",
  "Standard inquiry or booking integration where appropriate",
  "Testing, launch, and documented handover",
];

export function WebsitePurchase() {
  const { build, deposit, months, installment, monthlyCare, monthlyTotal, firstYearTotal } = websitePricing;

  return <section className="purchase-comparison" id="website-purchase" aria-labelledby="purchase-title">
    <div className="working-section-heading">
      <div>
        <h2 id="purchase-title">The same website either way.</h2>
        <p>These starting prices are for eligible business websites. We confirm your scope and total in a written quote.</p>
      </div>
    </div>
    <div className="purchase-options">
      <article>
        <h3>Project Ownership</h3>
        <p className="purchase-price">From <strong>{formatCad(build)}</strong></p>
        <p>One-time project price. Add Managed Care from {formatCad(monthlyCare)}/month if you’d like ongoing support.</p>
        <Link className="button button-outline" href="/contact?service=websites-ecommerce">Start a website project</Link>
      </article>
      <article>
        <h3>Managed Launch</h3>
        <p className="purchase-price">From <strong>{formatCad(monthlyTotal)}<span>/mo</span></strong></p>
        <p className="purchase-terms"><strong>{formatCad(deposit)} upfront</strong> and {months} monthly payments at the starting price.</p>
        <p className="purchase-total"><strong>{formatCad(firstYearTotal)} CAD</strong> starting total in year one, including Managed Care.</p>
        <p>Spread the same build cost and get monitoring, technical upkeep, and agreed updates during the installment period.</p>
        <a className="button button-outline" href="#payment-timeline">Explore the payments</a>
      </article>
    </div>
    <div className="purchase-included">
      <h3>Included with both</h3>
      <ul role="list">{websiteDeliverables.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
    </div>
    <p className="purchase-fees">Prices are in CAD, before applicable taxes and any disclosed third-party fees. Hosting, domain, and software costs are confirmed in your proposal.</p>
    <p className="purchase-fees">Online stores, custom software, and advanced integrations need <a className="text-link" href="#projects">a separate quote</a>.</p>
    <PaymentTimeline build={build} deposit={deposit} months={months} installment={installment} monthlyCare={monthlyCare} monthlyTotal={monthlyTotal} />
    <details className="purchase-breakdown">
      <summary>Hosting, fees, and ownership</summary>
      <div>
        <p>Your proposal lists which hosting, domain, and software fees are included and which you pay separately.</p>
        <p>The written agreement sets out ownership, access, cancellation, transfer, and handover.</p>
      </div>
    </details>
  </section>;
}
