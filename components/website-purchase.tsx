import Link from "next/link";
import { Check } from "lucide-react";
import { PaymentTimeline } from "@/components/payment-timeline";
import { getPricingPreview } from "@/content/pricing-preview";
import { formatCad } from "@/lib/cad";

const websiteDeliverables = [
  "Business-tailored, mobile-first design",
  "Foundational SEO and analytics setup",
  "Standard inquiry or booking integration where appropriate",
  "Testing, launch, and documented handover",
];

export function WebsitePurchase({ preview }: { preview: ReturnType<typeof getPricingPreview> }) {
  return <section className="purchase-comparison" id="website-purchase" aria-labelledby="purchase-title">
    <div className="working-section-heading">
      <div>
        <h2 id="purchase-title">The same website either way.</h2>
        <p>We agree on what you need in writing before you choose how to pay.</p>
      </div>
      {preview && <p className="purchase-preview-label">Local preview · Proposed pricing in CAD</p>}
    </div>
    <div className="purchase-options">
      <article>
        <h3>Project Ownership</h3>
        {preview ? <p className="purchase-price">From <strong>{formatCad(preview.build)}</strong></p> : <p className="purchase-price">A one-time project quote</p>}
        <p>Pay for the build as a project. Add ongoing care if you’d like help after launch.</p>
        <Link className="button button-outline" href="/contact?service=websites-ecommerce">Start a website project</Link>
      </article>
      <article>
        <h3>Managed Launch</h3>
        {preview ? <>
          <p className="purchase-price">From <strong>{formatCad(preview.monthlyTotal)}<span>/mo</span></strong></p>
          <p className="purchase-terms"><strong>{formatCad(preview.deposit)} upfront</strong> and {preview.months} monthly payments.</p>
          <p className="purchase-total"><strong>{formatCad(preview.firstYearTotal)} CAD</strong> total in year one, including care.</p>
        </> : <p className="purchase-price">A smaller upfront payment</p>}
        <p>Spread the build cost for eligible websites. Care during the installments includes monitoring, upkeep, and agreed updates.</p>
        {preview
          ? <a className="button button-outline" href="#payment-timeline">Explore the payments</a>
          : <Link className="button button-outline" href="/contact?service=websites-ecommerce">Discuss Managed Launch</Link>}
      </article>
    </div>
    <div className="purchase-included">
      <h3>Included with both</h3>
      <ul role="list">{websiteDeliverables.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
    </div>
    {preview && <p className="purchase-fees">Starting prices are in CAD, before applicable taxes and any disclosed third-party fees.</p>}
    {preview && <PaymentTimeline
      build={preview.build}
      deposit={preview.deposit}
      months={preview.months}
      installment={preview.installment}
      monthlyCare={preview.monthlyCare}
      monthlyTotal={preview.monthlyTotal}
    />}
    <details className="purchase-breakdown">
      <summary>Hosting, fees, and ownership</summary>
      <div>
        <p>We’ll confirm hosting, domain, and software fees in the written proposal, including which charges are included and which you pay separately.</p>
        <p>The written agreement sets out ownership, access, cancellation, transfer, and handover.</p>
      </div>
    </details>
  </section>;
}
