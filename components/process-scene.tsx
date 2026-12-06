import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CreditCard, Database, Package, ShoppingBag } from "lucide-react";
import { vintageJacket } from "@/components/project-artwork";

const services = [
  { icon: Package, title: "Orders / API", detail: "Order recorded" },
  { icon: CreditCard, title: "Payments", detail: "Payment approved" },
  { icon: Database, title: "Inventory", detail: "1 item deducted" },
];

const routes = {
  desktop: {
    connections: "M456 210 H505 M505 210 V111 Q505 91 525 91 H560 M505 210 H560 M505 210 V307 Q505 327 525 327 H560",
    order: "M456 210 H505 V111 Q505 91 525 91 H560 H525 Q505 91 505 111 V210 H560 H505 V307 Q505 327 525 327 H560",
  },
  compact: {
    connections: "M380 231 V286 M380 286 H133 V327 M380 286 V327 M380 286 H627 V327",
    order: "M380 231 V286 H133 V327 V286 H380 V327 V286 H627 V327",
  },
};

const metrics = [
  { title: "Orders", before: "7", after: "8" },
  { title: "Sales", before: "$504", after: "$588" },
  { title: "Jackets in stock", before: "12", after: "11" },
];

const sales = [
  { label: "Mon", value: 33 },
  { label: "Tue", value: 57 },
  { label: "Wed", value: 45 },
  { label: "Thu", value: 71 },
  { label: "Fri", value: 54 },
  { label: "Sat", value: 92 },
  { label: "Sun", value: 65 },
];

export function ProcessScene() {
  return (
    <div className="film-scene" aria-hidden="true">
      <div className="film-surface">
        <div className="film-chrome">
          <span className="film-chrome-dots"><i /><i /><i /></span>
          <span className="film-address film-written">raftervintage.shop</span>
        </div>

        <div className="film-store">
          <div className="film-shop-nav film-paper film-wire">
            <div className="film-skeleton-nav">
              <i className="film-skeleton" /><i className="film-skeleton" /><i className="film-skeleton" />
            </div>
            <div className="film-nav-links film-written">
              <strong>Rafter Vintage</strong>
              <span>Shop <span className="film-bag"><ShoppingBag /><b className="film-bag-count">1</b></span></span>
            </div>
          </div>

          <div className="film-shop-hero film-wire">
            <div className="film-shop-copy">
              <div className="film-skeleton-copy">
                <i className="film-skeleton" /><i className="film-skeleton" /><i className="film-skeleton" />
              </div>
              <div className="film-written">
                <span>Vintage workwear</span>
                <strong>Good things come around.</strong>
              </div>
              <div className="film-shop-action film-wire"><span className="film-written">Shop the collection</span></div>
            </div>
            <div className="film-shop-image film-wire">
              <span className="film-image-placeholder" />
              <Image className="film-shop-photo" src={vintageJacket.image} fill alt="" loading="eager" sizes="(max-width: 760px) 45vw, 430px" />
            </div>
          </div>

          <div className="film-products film-paper">
            <div className="film-product film-wire">
              <div className="film-thumb film-wire">
                <Image className="film-detail-photo" src={vintageJacket.image} fill alt="" sizes="90px" />
              </div>
              <i className="film-skeleton" />
              <div className="film-item-copy film-written">
                <strong>{vintageJacket.name}</strong><span>{vintageJacket.price}</span>
              </div>
              <span className="film-selection" />
            </div>
            <div className="film-product film-editorial film-wire">
              <i className="film-skeleton" />
              <div className="film-item-copy film-written"><strong>The spring edit</strong><span>Explore the collection</span></div>
              <ArrowRight className="film-written" />
            </div>
          </div>
        </div>
      </div>

      <div className="film-checkout-status">
        <ShoppingBag />
        <div className="film-status-window"><div><span>Jacket selected</span><span>Added to bag</span></div></div>
      </div>
      <div className="film-order-ticket">
        <span className="film-order-icon"><Check /></span>
        <span><strong>Order confirmed</strong><small>RV-1042</small></span>
      </div>

      <div className="film-backend">
        {Object.entries(routes).map(([device, route]) => (
          <svg className={'film-routes film-routes-' + device} key={device} viewBox="0 0 760 420" preserveAspectRatio="none" fill="none">
            <path className="film-route" pathLength="1" d={route.connections} />
            <path className="film-order-route" pathLength="1" d={route.order} />
          </svg>
        ))}
        <div className="film-systems">
          {services.map(({ icon: Icon, title, detail }) => (
            <div className="film-system" key={title}>
              <Icon />
              <div><strong>{title}</strong><span className="film-system-state">{detail}</span></div>
            </div>
          ))}
        </div>
      </div>

      <div className="film-dashboard">
        <header><strong>Store overview</strong><span>Rafter Vintage</span></header>
        <div className="film-metrics">
          {metrics.map(({ title, before, after }) => (
            <div key={title}>
              <span>{title}</span>
              <div className="film-metric-window"><div className="film-metric-values"><strong>{before}</strong><strong>{after}</strong></div></div>
            </div>
          ))}
        </div>
        <div className="film-sales">
          <span>Sales this week</span>
          <div className="film-chart">
            {sales.map(({ label, value }) => (
              <div className="film-chart-column" key={label}>
                <i className={label === "Sat" ? "film-chart-new" : undefined} style={{ height: value + "%" }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="film-insight">
          <div><strong>AI restock suggestion</strong><span>Staff review</span></div>
          <p>Reorder the indigo chore jacket before the weekend.</p>
        </div>
      </div>
    </div>
  );
}

export function ProcessFinale() {
  return (
    <div className="film-finale">
      <h2>Built for your business.<br /><span>Built to stay.</span></h2>
      <div className="film-ecosystem">
        <svg viewBox="0 0 300 32" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path pathLength="1" d="M150 2 V29 M150 12 H60 Q50 12 50 22 V29 M150 12 H240 Q250 12 250 22 V29" />
        </svg>
        <ul><li>Maintain</li><li>Improve</li><li>Grow</li></ul>
      </div>
      <Link className="button button-accent" href="/contact">Start a Project <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  );
}
