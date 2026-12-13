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
        <h2 id="purchase-title">Compare payments.</h2>
        <p>Same website scope. Starting prices apply to eligible business websites.</p>
      </div>
    </div>
    <div className="purchase-options">
      <article>
        <h3>Pay upfront</h3>
        <p className="purchase-price">From <strong>{formatCad(build)}</strong></p>
        <p>One-time website cost. Optional Managed Care from {formatCad(monthlyCare)}/month.</p>
        <Link className="button button-outline" href="/contact?service=websites-ecommerce">Start a website project</Link>
      </article>
      <article>
        <h3>Pay monthly</h3>
        <span className="purchase-plan-name">Managed Launch</span>
        <p className="purchase-price">From <strong>{formatCad(monthlyTotal)}<span>/mo</span></strong></p>
        <p className="purchase-terms"><strong>{formatCad(deposit)} upfront</strong> and {months} monthly payments at the starting price.</p>
        <dl className="purchase-terms-grid">
          <dt>Website development</dt><dd>{formatCad(build)}</dd>
          <dt>Care for {months} months</dt><dd>{formatCad(monthlyCare * months)}</dd>
          <dt>First-year starting total</dt><dd>{formatCad(firstYearTotal)}</dd>
        </dl>
        <p>Pay for the same website with Managed Care during the installments. After the last payment, care can continue from {formatCad(monthlyCare)}/month.</p>
        <a className="button button-outline" href="#payment-timeline">Explore the payments</a>
      </article>
    </div>
    <div className="purchase-included">
      <h3>Included with both</h3>
      <ul role="list">{websiteDeliverables.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
    </div>
    <p className="purchase-fees">Prices are in CAD, before applicable taxes and any disclosed third-party fees. Your quote confirms hosting, domain, software fees, ownership, and handover.</p>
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
