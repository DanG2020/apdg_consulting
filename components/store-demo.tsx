"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { vintageJacket } from "@/components/project-artwork";

export function StoreDemo() {
  const [step, setStep] = useState<"shop" | "bag" | "order">("shop");

  return <div className="store-demo-actions">
    <p aria-live="polite" role="status">
      {step === "shop" ? "Try a sample checkout." : step === "bag" ? `1 item in your bag. Subtotal ${vintageJacket.price}.` : "Sample order RV-1042 placed. Inventory updated."}
    </p>
    <div>
      {step === "shop" ? (
        <button type="button" className="button button-dark" onClick={() => setStep("bag")}><ShoppingBag size={16} aria-hidden="true" /> Add to demo bag</button>
      ) : step === "bag" ? (
        <button type="button" className="button button-dark" onClick={() => setStep("order")}>Place sample order</button>
      ) : <span className="button"><Check size={16} aria-hidden="true" /> Demo order complete</span>}
      {step !== "shop" && <button type="button" className="button button-outline" onClick={() => setStep("shop")}>Reset demo</button>}
    </div>
    <p className="fine-print">Fictional shop. No payment or personal details needed.</p>
  </div>;
}
