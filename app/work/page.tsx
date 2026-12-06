import Image from "next/image";
import type { Metadata } from "next";
import { AnalyticsDemo } from "@/components/analytics-demo";
import { BendpointProject } from "@/components/bendpoint-project";
import { OrderReviewDemo } from "@/components/order-review-demo";
import { vintageJacket } from "@/components/project-artwork";
import { StoreDemo } from "@/components/store-demo";
import { Action, PageIntro, ProjectCallout, TextLink } from "@/components/site";
import { farmConcept } from "@/content/work";

export const metadata: Metadata = { title: "Project Examples", description: "See the BendPoint Advisory website built by APDG, and try demos for online retail and wholesale order review." };

export default function WorkPage() {
  return <>
    <PageIntro label="Project examples" title="See the work. Try the demos.">Explore the BendPoint Advisory website, then try a fictional checkout, order review, or reporting dashboard.</PageIntro>
    <div className="shell section demo-gallery">
      <BendpointProject />
      <section className="demo-feature" id="fashion" aria-labelledby="retail-demo-heading">
        <div className="demo-feature-copy">
          <p className="eyebrow">Retail · APDG demo</p>
          <h2 id="retail-demo-heading">A vintage shop, ready to sell online.</h2>
          <p>Rafter Vintage shows what a small shop could launch with a focused catalogue, clear product pages, and a way to buy online.</p>
          <p>For a retailer with multiple locations, we would also check how stock moves between stores before deciding whether to sync it.</p>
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

      <section className="demo-feature wholesale-demo" id="wholesale" aria-labelledby="order-demo-heading">
        <div className="demo-feature-copy">
          <p className="eyebrow">Wholesale · APDG demo</p>
          <h2 id="order-demo-heading">From emailed PO to a draft your team can review.</h2>
          <p>Open the draft, then match the bracket to an item in the sample catalogue. The finished draft is ready for staff review.</p>
          <p>For a real integration, we confirm the catalogue, import format, and approval rules with your team first.</p>
          <Action href="/contact?service=integrations" secondary>Discuss an Integration</Action>
        </div>
        <OrderReviewDemo />
      </section>

      <section className="demo-feature wholesale-demo" id="analytics" aria-labelledby="analytics-demo-heading">
        <div className="demo-feature-copy">
          <p className="eyebrow">Operations dashboard · Demo</p>
          <h2 id="analytics-demo-heading">See which orders need attention.</h2>
          <p>Compare months and see how many orders are still awaiting review. A real dashboard can bring that information together from the systems your team already uses.</p>
          <Action href="/contact?service=analytics-ai" secondary>Discuss a Reporting Project</Action>
        </div>
        <AnalyticsDemo />
      </section>

      <section className="demo-extra" id="farm">
        <div><p className="eyebrow">Agriculture · Project concept</p><h2>{farmConcept.name}</h2></div>
        <div><p>{farmConcept.detail}</p><TextLink href="/services#websites-ecommerce">Explore ecommerce services</TextLink></div>
      </section>
    </div>
    <ProjectCallout />
  </>;
}
