import Image from "next/image";
import { Cable, Database, Handshake, Sparkles } from "lucide-react";
import { vintageJacket } from "@/components/project-artwork";

const connections = [
  { id: "api", icon: Cable, title: "Store API", detail: "Checkout and orders", path: "M418 229 H463 Q480 229 480 212 V102 Q480 85 497 85 H537" },
  { id: "data", icon: Database, title: "Inventory database", detail: "One stock record", path: "M418 229 H463 Q480 229 480 212 V189 Q480 172 497 172 H537" },
  { id: "ai", icon: Sparkles, title: "AI and reporting", detail: "Drafts for staff review", path: "M418 229 H463 Q480 229 480 245 Q480 261 497 261 H537" },
  { id: "care", icon: Handshake, title: "APDG care", detail: "Monitor and improve", path: "M418 229 H463 Q480 229 480 246 V332 Q480 349 497 349 H537" },
] as const;

export function ProcessScene() {
  return (
    <div className="film-scene" aria-hidden="true">
      <div className="film-grid" />
      <svg className="film-traces" viewBox="0 0 740 440" preserveAspectRatio="none" fill="none">
        {connections.map(({ id, path }) => <path key={id} className="film-trace" pathLength="1" d={path} />)}
        {connections.slice(0, 3).map(({ id, path }) => <path key={id} className="film-signal" pathLength="1" d={path} />)}
      </svg>
      <div className="film-surface">
        <header className="film-chrome">
          <span className="film-chrome-dots"><i /><i /><i /></span>
          <span className="film-address">Rafter Vintage</span>
        </header>

        <div className="film-store">
          <div className="film-shop-nav film-paper">
            <span className="film-store-text"><strong>Rafter Vintage</strong><span>Shop &nbsp; Bag</span></span>
            <span className="film-draft film-nav-draft"><i /><i /></span>
          </div>
          <div className="film-shop-banner">
            <div className="film-shop-copy">
              <div className="film-store-text"><span>Spring collection</span><strong>Good things come around.</strong><span className="film-shop-link">See the collection</span></div>
              <div className="film-draft film-copy-draft"><i /><i /><i /><i /></div>
            </div>
            <div className="film-shop-image">
              <Image className="film-shop-photo" src={vintageJacket.image} fill alt="" sizes="(max-width: 760px) 30vw, 290px" />
              <svg className="film-image-guides" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
                <path className="film-draft-path" pathLength="1" d="M1 1 H99 V99 H1 Z" />
                <path className="film-draft-path" pathLength="1" d="M1 1 L99 99 M99 1 L1 99" />
              </svg>
            </div>
          </div>
          <div className="film-shop-product film-paper">
            <span className="film-store-text"><span>{vintageJacket.name}</span><span className="film-stock">In stock</span><strong>{vintageJacket.price}</strong></span>
            <span className="film-draft film-nav-draft"><i /><i /></span>
          </div>
        </div>

        <div className="film-brief">
          <strong>Take the shop online.</strong>
          <span>One storefront, one inventory.</span>
        </div>
      </div>

      {connections.map(({ id, icon: Icon, title, detail }) => (
        <div className={'film-module film-' + id} key={id}>
          <Icon size={16} strokeWidth={1.55} />
          <div><strong>{title}</strong><span>{detail}</span></div>
        </div>
      ))}
    </div>
  );
}
