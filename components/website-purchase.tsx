import { formatPreviewCad, getPricingPreview } from "@/content/pricing-preview";

export function WebsitePurchase() {
  const preview = getPricingPreview();
  return <section className="purchase-comparison" id="website-purchase" aria-labelledby="purchase-title">
    <div className="working-section-heading">
      <div><h2 id="purchase-title">Two ways to start a website.</h2><p>We scope the same eligible build first. Then discuss how you’d like to pay.</p></div>
      {preview && <p className="purchase-preview-label">Local pricing preview · Proposed CAD pricing</p>}
    </div>
    <div className="purchase-options">
      <article>
        <h3>Project Ownership</h3>
        {preview ? <p className="purchase-price">From <strong>{formatPreviewCad(preview.build)}</strong></p> : <p className="purchase-price">A written project quote</p>}
        <p>Pay for the scoped build. Your agreement covers deliverables and handover, with the option to add ongoing care.</p>
      </article>
      <article>
        <h3>Managed Launch</h3>
        {preview ? <p className="purchase-price">From <strong>{formatPreviewCad(preview.deposit)}</strong> upfront + <strong>{formatPreviewCad(preview.monthlyTotal)}</strong>/month for {preview.months} months</p> : <p className="purchase-price">A smaller initial payment for eligible projects</p>}
        <p>Spread the build cost over an agreed period with defined care during the installments.</p>
        {preview && <p className="purchase-total">First year total <strong>{formatPreviewCad(preview.firstYearTotal)} CAD</strong></p>}
      </article>
    </div>
    <details className="purchase-breakdown">
      <summary>Payment breakdown, ownership, and handover</summary>
      <div>
        {preview && <p>Each {formatPreviewCad(preview.monthlyTotal)} payment includes {formatPreviewCad(preview.installment)} towards the build and {formatPreviewCad(preview.monthlyCare)} for care. The build installment ends after {preview.months} payments. Optional care then starts at {formatPreviewCad(preview.monthlyCare)}/month.</p>}
        {!preview && <p>For eligible projects we’ll show the initial payment, each build installment, any care charge, and the full cost before you decide. Once the development payments end, ongoing care is optional.</p>}
        <p>The written agreement sets out ownership, access, cancellation, transfer, and handover.</p>
      </div>
    </details>
  </section>;
}
