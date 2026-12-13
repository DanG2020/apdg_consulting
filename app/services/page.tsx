import Link from "next/link";
import { ArrowDownRight, ArrowRight, Radio } from "lucide-react";
import { CareDemo } from "@/components/care-demo";
import { GrowthPreview, InquiryWorkflow } from "@/components/service-previews";
import { ProjectCallout, TextLink } from "@/components/site";
import { WebsitePreviews } from "@/components/website-previews";
import { capabilities } from "@/content/capabilities";
import { assessmentHref } from "@/content/inquiry";
import { introductoryPricingNote, websitePricing } from "@/content/pricing";
import { formatCad } from "@/lib/cad";
import { pageMetadata } from "@/lib/page-metadata";
import "./services.css";

export const metadata = pageMetadata("/services", "Website Design, Management, SEO & Automation", "See what APDG builds and manages for Ontario businesses. Explore website design, care, local SEO, marketing, and AI-assisted automation.");

export default function ServicesPage() {
  return <>
    <section className="services-intro" aria-labelledby="services-title">
      <div className="shell">
        <div>
          <p className="eyebrow">APDG services</p>
          <h1 id="services-title">Good technology makes business easier.</h1>
        </div>
        <p>Launch a better website, keep it working, bring in more of the right inquiries, or take a manual task off your team’s plate.</p>
      </div>
    </section>
    <nav className="shell services-anchor-nav" aria-label="Explore services">
      {capabilities.map(({ id, short }) => <a href={"#" + id} key={id}>{short}<ArrowDownRight size={17} aria-hidden="true" /></a>)}
    </nav>

    <section className="shell service-showcase service-web" id="websites-ecommerce" aria-labelledby="websites-heading">
      <div className="service-showcase-copy">
        <h2 id="websites-heading">{capabilities[0].title}</h2>
        <p>Make it easy to find your business, request a quote, book a visit, or buy online.</p>
        <p>We build and improve business websites, online stores, and booking experiences. Responsive design, search foundations, and testing key actions are part of an appropriate build.</p>
        <p className="service-offer"><span>Business websites from</span><strong>{formatCad(websitePricing.build)} CAD</strong><small>{introductoryPricingNote} Online stores are quoted separately.</small></p>
        <Link className="button button-dark" href="/pricing">Compare website pricing <ArrowRight size={17} aria-hidden="true" /></Link>
        <TextLink href={assessmentHref}>Request a complimentary digital assessment</TextLink>
        <TextLink href="/process#process-details">See the project timeline</TextLink>
      </div>
      <div className="service-visual service-website-preview"><WebsitePreviews /></div>
    </section>

    <div className="service-care-band">
      <section className="shell service-showcase service-care" id="support" aria-labelledby="care-heading">
        <span id="security" className="service-legacy-anchor" />
        <div className="service-showcase-copy">
          <Radio className="service-care-icon" size={26} aria-hidden="true" />
          <h2 id="care-heading">{capabilities[1].title}</h2>
          <p>Make sure the parts customers depend on actually work. A site can be online while its inquiry form fails.</p>
          <p>Managed Care covers agreed maintenance, minor updates, and direct technical support. We confirm hosting, available site and form checks, backup arrangements, and reporting in your written scope.</p>
          <p className="service-offer"><span>Managed Care from</span><strong>{formatCad(websitePricing.monthlyCare)}<small>/month</small></strong><small>{introductoryPricingNote}</small></p>
          <Link className="button button-accent" href="/contact?service=support">Discuss Managed Care <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="service-visual"><CareDemo /></div>
      </section>
    </div>

    <section className="shell service-showcase service-growth" id="analytics-ai" aria-labelledby="growth-heading">
      <div className="service-showcase-copy">
        <h2 id="growth-heading">{capabilities[2].title}</h2>
        <p>Help the right people find you, see where inquiries come from, and use that information to choose what to improve.</p>
        <dl className="service-scope">
          <div><dt>Search visibility</dt><dd>Technical and on-page SEO, local search, and Google Business Profile support. Clear content helps people and modern search tools understand what you offer.</dd></div>
          <div><dt>Measurement and improvement</dt><dd>Review verified analytics each month when access is available, then implement one agreed improvement. APDG checks any AI-assisted recommendations before sharing them.</dd></div>
          <div><dt>Marketing and content</dt><dd>Plan a monthly calendar and four branded posts with captions and client-approved publishing across agreed channels. Advanced campaigns and ad spend are quoted separately.</dd></div>
        </dl>
        <div className="service-growth-offers">
          <p><strong>Growth Partner</strong><span>From {formatCad(websitePricing.growthPartner)}/month · Care plus search and analytics</span></p>
          <p><strong>Marketing &amp; Content</strong><span>From {formatCad(websitePricing.marketingContent)}/month · Website care available separately</span></p>
        </div>
        <p className="fine-print">{introductoryPricingNote}</p>
        <Link className="button button-dark" href="/contact?service=analytics-ai">Discuss your growth goals <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="service-visual"><GrowthPreview /></div>
    </section>

    <section className="shell service-showcase service-automation" id="integrations" aria-labelledby="automation-heading">
      <span id="custom-software" className="service-legacy-anchor" />
      <div className="service-showcase-copy">
        <h2 id="automation-heading">{capabilities[3].title}</h2>
        <p>{capabilities[3].summary}</p>
        <p>We start with the software you already use. Where supported, we connect tools, organize inquiries or purchase orders, and prepare drafts for staff to review. We build portals, dashboards, or custom workflows where they solve a clear need.</p>
        <p>Integrations and custom software are individually quoted.</p>
        <Link className="button button-dark" href="/contact?service=integrations">Discuss a workflow <ArrowRight size={17} aria-hidden="true" /></Link>
        <TextLink href="/work#wholesale">Try the purchase-order review</TextLink>
      </div>
      <div className="service-visual"><InquiryWorkflow /></div>
    </section>
    <ProjectCallout />
  </>;
}
