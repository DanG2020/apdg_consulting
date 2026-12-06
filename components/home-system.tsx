import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import { vintageJacket } from "@/components/project-artwork";

export function HomeSystem() {
  return (
    <Link href="/process" className="hero-system" aria-label="See how the Rafter Vintage demo was built">
      <div className="hero-system-visual" aria-hidden="true">
        <div className="hero-system-wire" />
        <div className="hero-store">
          <div className="hero-store-bar"><span><i /><i /><i /></span><span>Rafter Vintage</span></div>
          <div className="hero-store-content">
            <div><span>Spring collection</span><strong>Good things come around.</strong><span className="hero-store-shop">Shop vintage</span></div>
            <div className="hero-store-photo"><Image src={vintageJacket.image} alt="" fill preload sizes="(max-width: 760px) 49vw, 350px" /></div>
          </div>
          <div className="hero-store-product"><span>{vintageJacket.name}</span><strong>{vintageJacket.price}</strong></div>
        </div>
        <div className="hero-system-order">
          <ShoppingBag size={18} strokeWidth={1.6} />
          <div><strong>Order RV-1042</strong><span>Payment recorded</span></div>
          <div className="hero-system-sync"><Check size={15} strokeWidth={1.8} /> Inventory synced</div>
        </div>
      </div>
      <span className="hero-system-caption">Rafter Vintage · Interactive demo <ArrowUpRight size={16} aria-hidden="true" /></span>
    </Link>
  );
}
