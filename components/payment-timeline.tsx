"use client";

import { useState } from "react";
import { formatCad } from "@/lib/cad";

type PaymentTerms = {
  build: number;
  deposit: number;
  months: number;
  installment: number;
  monthlyCare: number;
  monthlyTotal: number;
};

export function PaymentTimeline({ build, deposit, months, installment, monthlyCare, monthlyTotal }: PaymentTerms) {
  const [paid, setPaid] = useState(0);
  const websitePaid = deposit + paid * installment;
  const remaining = build - websitePaid;
  const totalPaid = deposit + paid * monthlyTotal;
  const checkpoints = [[0, "Upfront"], [Math.floor(months / 2), "Halfway"], [months, "Final payment"]] as const;

  return <section id="payment-timeline" className="payment-timeline" aria-labelledby="payment-heading">
    <div className="payment-intro">
      <h3 id="payment-heading">See how Managed Launch works.</h3>
      <p>At the starting price, pay <strong>{formatCad(deposit)} upfront</strong>. Each monthly payment includes <strong>{formatCad(installment)} for the website</strong> and <strong>{formatCad(monthlyCare)} for care</strong>.</p>
    </div>
    <div className="payment-control">
      <label htmlFor="completed-payments">Monthly payments completed <strong aria-hidden="true">{paid} of {months}</strong></label>
      <input id="completed-payments" name="completed-payments" type="range" min={0} max={months} step={1} value={paid} aria-valuetext={paid + " of " + months} onChange={event => setPaid(Number(event.currentTarget.value))} />
      <div className="payment-checkpoints">
        {checkpoints.map(([amount, label]) => <button key={label} type="button" aria-pressed={paid === amount} onClick={() => setPaid(amount)}>{label}</button>)}
      </div>
    </div>
    <div className="payment-results" aria-live="polite" aria-atomic="true">
      <dl>
        <div><dt>Website cost paid</dt><dd>{formatCad(websitePaid)}</dd></div>
        <div><dt>Website balance</dt><dd>{formatCad(remaining)}</dd></div>
        <div><dt>Total paid including care</dt><dd>{formatCad(totalPaid)}</dd></div>
      </dl>
      <p>{paid === months ? "The website is fully paid for. " : "The website installment ends after the final payment. "}Optional Managed Care can continue from {formatCad(monthlyCare)} per month.</p>
    </div>
  </section>;
}
