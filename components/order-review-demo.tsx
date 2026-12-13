"use client";

import { useState } from "react";
import { Check, FileText } from "lucide-react";

type ReviewStage = "unmatched" | "matched" | "approved";

export function OrderReviewDemo() {
  const [review, setReview] = useState(false);
  const [stage, setStage] = useState<ReviewStage>("unmatched");
  const [item, setItem] = useState("MB-04");
  const [error, setError] = useState(false);

  function act() {
    if (stage === "approved") {
      setStage("unmatched");
      setItem("MB-04");
      return;
    }
    if (stage === "matched") {
      setStage("approved");
      return;
    }
    if (item !== "MB-04") {
      setError(true);
      return;
    }
    setError(false);
    setStage("matched");
  }

  const action = stage === "approved" ? "Reset sample order" : stage === "matched" ? "Approve sample draft" : "Match to " + item;

  return (
    <section className="order-demo" aria-label="Fictional purchase-order review">
      <div className="demo-switch" role="group" aria-label="Order example view">
        <button type="button" aria-pressed={!review} onClick={() => setReview(false)}>Incoming order</button>
        <button type="button" aria-pressed={review} onClick={() => setReview(true)}>Draft order</button>
      </div>
      <div className="demo-order-content">
        <div className="demo-order-heading"><FileText size={20} aria-hidden="true" /><div><h3>Purchase order 1042</h3><p>Northline Supply · Fictional data</p></div></div>
        <div className="demo-order-lines">
          <div><strong>12 × Brass coupling</strong><span>{review ? "Matched to BC-012" : "Customer part B12"}</span></div>
          <div><strong>4 × Mounting bracket</strong><span>{review ? (stage === "unmatched" ? "Needs an item match" : "Matched to MB-04") : "Customer part BRKT-A"}</span></div>
        </div>
        {review && <div className="demo-exception">
          <div role="status">
            {stage === "approved" && <p><Check size={18} aria-hidden="true" />Sample draft approved. No order was sent.</p>}
            {stage === "matched" && <p><Check size={18} aria-hidden="true" />Both items matched. Review the draft before approving it.</p>}
            {stage === "unmatched" && <p>BRKT-A has no saved match. Select a catalogue item.</p>}
          </div>
          {stage === "unmatched" && <label className="demo-catalogue-field">Catalogue item
            <select value={item} onChange={event => { setItem(event.currentTarget.value); setError(false); }} aria-invalid={error}>
              <option value="MB-04">MB-04 · Mounting bracket</option>
              <option value="BC-012">BC-012 · Brass coupling</option>
            </select>
          </label>}
          {error && <p role="alert">That is a coupling. Select the mounting bracket for BRKT-A.</p>}
          <button type="button" className="button button-outline" onClick={act}>{action}</button>
        </div>}
      </div>
    </section>
  );
}
