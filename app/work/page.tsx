import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { AnalyticsDemo } from "@/components/analytics-demo";
import { CareDemo } from "@/components/care-demo";
import { BendpointProject } from "@/components/bendpoint-project";
import { PortfolioFilters } from "@/components/portfolio-filters";
import { OrderReviewDemo } from "@/components/order-review-demo";
import { vintageJacket } from "@/components/project-artwork";
import { StoreDemo } from "@/components/store-demo";
import { WebsitePreviews } from "@/components/website-previews";
import { Action, ProjectCallout, TextLink } from "@/components/site";
import { farmConcept } from "@/content/work";
import "../premium-editorial.css";
import "./work.css";

export const metadata = pageMetadata("/work", "Our Work", "See the live BendPoint Advisory website built by APDG, then try interactive demos for websites, order review, reporting, and website support.", "/work/bendpoint-desktop.webp");

export default function WorkPage() {
  return <>
    <section className="editorial-intro">
      <div className="shell editorial-heading">
        <h1>Our Work</h1>
        <p>See the website we built for BendPoint Advisory, then try interactive demos for websites, online stores, and business software.</p>
      </div>
    </section>
    <div className="shell section demo-gallery editorial-work">
      <BendpointProject />
      <header className="work-demo-heading">
        <h2>Interactive demos</h2>
        <p>Try these examples with fictional businesses and sample data.</p>
        <div className="work-industry-links">
          <Link className="text-link" href="/demos">Browse industry website demos</Link>
          <Link className="text-link" href="/industries/clinics">Solutions for Clinics</Link>
          <a className="text-link" href="/work#fashion">Try the retail checkout</a>
        </div>
      </header>
      <PortfolioFilters demos={{
        websites: <>
          <div id="website-demos"><WebsitePreviews /></div>
          <section className="demo-feature" id="fashion" aria-labelledby="retail-demo-heading">
            <div className="demo-feature-copy">
              <p className="eyebrow">Interactive demo · Retail</p>
              <h3 id="retail-demo-heading">Rafter Vintage storefront</h3>
              <p>Explore a product, add it to your bag, and preview checkout with a sample order.</p>
              <Action href="/contact?service=websites-ecommerce" secondary>Discuss an Online Store</Action>
            </div>
            <div className="retail-demo">
              <div className="retail-demo-brand">Rafter Vintage</div>
              <div className="retail-demo-image"><Image src={vintageJacket.image} alt="Dark indigo chore jacket on a wooden hanger" fill sizes="(max-width: 800px) 94vw, 570px" /></div>
              <div className="retail-demo-info">
                <div><h3>{vintageJacket.name}</h3><p>One of one · Size M</p></div>
                <strong>{vintageJacket.price}</strong>
              </div>
              <details className="retail-details"><summary>Product details</summary><p>A midweight denim work jacket with three patch pockets and light wear at the cuffs. Chest 22 in. laid flat.</p></details>
              <details className="retail-details"><summary>Pickup & delivery</summary><p>Example options include local pickup or shipping across Canada. No orders are placed through this demo.</p></details>
              <StoreDemo />
            </div>
          </section>
        </>,
        automation: (
          <section className="demo-feature wholesale-demo" id="wholesale" aria-labelledby="order-demo-heading">
            <div className="demo-feature-copy">
              <p className="eyebrow">Interactive demo · Wholesale</p>
              <h3 id="order-demo-heading">Purchase order review</h3>
              <p>Open a sample purchase order, match the item to the catalogue, and review the draft before approving it.</p>
              <Action href="/contact?service=integrations" secondary>Discuss an Integration</Action>
            </div>
            <OrderReviewDemo />
          </section>
        ),
        intelligence: (
          <section className="demo-feature wholesale-demo" id="analytics" aria-labelledby="analytics-demo-heading">
            <div className="demo-feature-copy">
              <p className="eyebrow">Interactive demo · Reporting</p>
              <h3 id="analytics-demo-heading">Order activity dashboard</h3>
              <p>Compare months, drill down by week, and see which orders are still awaiting review.</p>
              <Action href="/contact?service=analytics-ai" secondary>Discuss a Reporting Project</Action>
            </div>
            <AnalyticsDemo />
          </section>
        ),
        care: (
          <section className="demo-feature managed-care-showcase" id="managed-care" aria-labelledby="care-demo-title">
            <div className="demo-feature-copy">
              <p className="eyebrow">Interactive demo · Website support</p>
              <h3 id="care-demo-title">Website and form monitoring</h3>
              <p>Follow a sample quote form from a failed check to a confirmed recovery.</p>
              <Action href="/contact?service=support" secondary>Discuss Managed Care</Action>
            </div>
            <CareDemo />
          </section>
        ),
      }} />

      <details className="work-concept-note" id="farm">
        <summary>Concept only · {farmConcept.name}</summary>
        <p>{farmConcept.detail}</p><TextLink href="/services#websites-ecommerce">Explore ecommerce services</TextLink>
      </details>
    </div>
    <ProjectCallout />
  </>;
}
