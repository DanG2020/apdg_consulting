"use client";

import { useState } from "react";
import { Check, FileText } from "lucide-react";

export function OrderReviewDemo() {
  const [review, setReview] = useState(false);
  const [matched, setMatched] = useState(false);

  return (
    <div className="order-demo">
      <div className="demo-switch" role="group" aria-label="Order example view">
        <button type="button" aria-pressed={!review} onClick={() => setReview(false)}>Incoming order</button>
        <button type="button" aria-pressed={review} onClick={() => setReview(true)}>Draft order</button>
      </div>
      <div className="demo-order-content">
        <div className="demo-order-heading"><FileText size={20} aria-hidden="true" /><div><h3>Purchase order 1042</h3><p>Northline Supply · Fictional data</p></div></div>
        <div className="demo-order-lines">
          <div><strong>12 × Brass coupling</strong><span>{review ? "Matched to BC-012" : "Customer part B12"}</span></div>
          <div><strong>4 × Mounting bracket</strong><span>{review ? (matched ? "Matched to MB-04" : "Needs an item match") : "Customer part BRKT-A"}</span></div>
        </div>
        {review && <div className="demo-exception" role="status">
          {matched
            ? <p><Check size={18} aria-hidden="true" />Both items matched. The draft is ready for staff review.</p>
            : <><p>BRKT-A has no saved match in the catalogue.</p><button type="button" className="button button-outline" onClick={() => setMatched(true)}>Match to MB-04</button></>}
        </div>}
      </div>
    </div>
  );
}
