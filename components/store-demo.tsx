"use client";

import { useRef, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { vintageJacket } from "@/components/project-artwork";

export function StoreDemo() {
  const [step, setStep] = useState<"shop" | "bag" | "order">("shop");
  const action = useRef<HTMLButtonElement>(null);

  function reset() {
    setStep("shop");
    action.current?.focus();
  }

  return <div className="store-demo-actions">
    <div className="store-demo-readout" role="status">
      <strong>{step === "shop" ? "Sample checkout" : step === "bag" ? "One item in your demo bag" : "Demo order complete"}</strong>
      <p>{step === "shop" ? "Try adding the jacket to your bag." : step === "bag" ? `Subtotal ${vintageJacket.price}. One jacket is available.` : "Sample order RV-1042 confirmed. Sample stock moved from one to zero."}</p>
    </div>
    <div>
      <button ref={action} type="button" className="button button-dark" onClick={() => setStep(step === "shop" ? "bag" : step === "bag" ? "order" : "shop")}>
        {step === "shop" && <ShoppingBag size={16} aria-hidden="true" />}
        {step === "shop" ? "Add to demo bag" : step === "bag" ? "Place sample order" : "Start another sample order"}
      </button>
      {step === "bag" && <button type="button" className="button button-outline" onClick={reset}>Reset demo</button>}
    </div>
    <p className="fine-print">Fictional shop. No payment or personal details needed.</p>
  </div>;
}
