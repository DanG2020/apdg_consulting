import Image from "next/image";
import { Activity, Cable, CreditCard, Database, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";
import { vintageJacket } from "@/components/project-artwork";

const connections = [
  { id: "api", icon: Cable, title: "Store API", detail: "Order linked to customer", row: 65, mobile: [118, 292] },
  { id: "payment", icon: CreditCard, title: "Payments", detail: "Payment provider confirmed", row: 140, mobile: [370, 292] },
  { id: "data", icon: Database, title: "Inventory", detail: "Stock −1 in database", row: 215, mobile: [622, 292] },
  { id: "ai", icon: Sparkles, title: "Operations report", detail: "AI restock draft for review", row: 290, mobile: [242, 368] },
  { id: "care", icon: Activity, title: "APDG support", detail: "Monitor · patch · improve", row: 365, mobile: [498, 368] },
] as const;

function orderPath(row: number) {
  return `M401 224 H470 C510 224 475 ${row} 515 ${row} H547`;
}

function mobileOrderPath(x: number, y: number) {
  return `M370 201 V239 C370 255 ${x} 237 ${x} 257 V${y}`;
}

export function ProcessScene() {
  return (
    <div className="film-scene" aria-hidden="true">
      <div className="film-grid" />
      <svg className="film-traces" viewBox="0 0 740 440" preserveAspectRatio="none" fill="none">
        {connections.map(({ id, row }) => <path key={id} className={'film-trace film-line-' + id} pathLength="1" d={orderPath(row)} />)}
        {connections.slice(0, 4).map(({ id, row }) => <path key={id} className={'film-signal film-signal-' + id} pathLength="1" d={orderPath(row)} />)}
      </svg>
      <svg className="film-traces film-traces-compact" viewBox="0 0 740 440" preserveAspectRatio="none" fill="none">
        {connections.map(({ id, mobile: [x, y] }) => <path key={id} className={'film-trace film-line-' + id} pathLength="1" d={mobileOrderPath(x, y)} />)}
        {connections.slice(0, 4).map(({ id, mobile: [x, y] }) => <path key={id} className={'film-signal film-signal-' + id} pathLength="1" d={mobileOrderPath(x, y)} />)}
      </svg>
      <div className="film-surface">
        <header className="film-chrome">
          <span className="film-chrome-dots"><i /><i /><i /></span>
          <span className="film-address">Rafter Vintage</span>
        </header>

        <div className="film-store">
          <div className="film-shop-nav film-paper">
            <span className="film-store-text"><strong>Rafter Vintage</strong><span>Shop &nbsp; Bag <b className="film-bag-count">1</b></span></span>
            <span className="film-draft film-nav-draft"><i /><i /></span>
          </div>
          <div className="film-shop-banner">
            <div className="film-shop-copy">
              <div className="film-store-text"><span>Spring collection</span><strong>Good things come around.</strong><span className="film-shop-link">See the collection</span></div>
              <div className="film-draft film-copy-draft"><i /><i /><i /><i /></div>
            </div>
            <div className="film-shop-image">
              <Image className="film-shop-photo" src={vintageJacket.image} fill alt="" sizes="(max-width: 760px) 36vw, 350px" />
              <span className="film-product-select">Indigo chore jacket selected</span>
              <svg className="film-image-guides" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
                <path className="film-draft-path" pathLength="1" d="M1 1 H99 V99 H1 Z" />
                <path className="film-draft-path" pathLength="1" d="M1 1 L99 99 M99 1 L1 99" />
              </svg>
            </div>
          </div>
          <div className="film-shop-product film-paper">
            <span className="film-store-text"><span>{vintageJacket.name}</span><span className="film-stock">Stock updated</span><strong>{vintageJacket.price}</strong></span>
            <span className="film-draft film-nav-draft"><i /><i /></span>
          </div>
        </div>

        <div className="film-brief">
          <strong>Take the shop online.</strong>
          <span>One storefront, one inventory.</span>
          <span className="film-brief-scope">Storefront · Orders · Inventory · Operations</span>
        </div>
        <div className="film-checkout">
          <div><strong>Demo checkout</strong><span>1 item</span></div>
          <p>{vintageJacket.name}</p>
          <div><span>Total</span><strong>{vintageJacket.price}</strong></div>
          <div className="film-order-action"><div><span>Ready for checkout</span><span>Order RV-1042 confirmed</span></div></div>
        </div>
      </div>

      {connections.map(({ id, icon: Icon, title, detail, row }) => (
        <div className={'film-module film-' + id} style={{ "--film-row": row / 4.4 + "%" } as CSSProperties} key={id}>
          <Icon size={17} strokeWidth={1.55} />
          <div><strong>{title}</strong><span>{detail}</span></div>
          {id === "ai" && <><div className="film-order-count"><div><strong>07</strong><strong>08</strong></div><span>orders</span></div><span className="film-order-bars"><i /><i /><i /><i /></span></>}
        </div>
      ))}
      <div className="film-order-log"><span>RV-1042</span><strong>Paid</strong><strong>Stock synced</strong><strong>Draft queued</strong></div>
    </div>
  );
}
