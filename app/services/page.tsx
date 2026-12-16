import Link from "next/link";
import { ArrowDownRight, ArrowRight, Radio } from "lucide-react";
import { CareDemo } from "@/components/care-demo";
import { GrowthPreview, InquiryWorkflow } from "@/components/service-previews";
import { ProjectCallout, TextLink } from "@/components/site";
import { WebsitePreviews } from "@/components/website-previews";
import { assessmentHref } from "@/content/inquiry";
import { introductoryPricingNote, websitePricing } from "@/content/pricing";
import { formatCad } from "@/lib/cad";
import { pageMetadata } from "@/lib/page-metadata";
import "./services.css";

export const metadata = pageMetadata(
  "/services",
  "Websites, Website Support, SEO & Automation",
  "Hire APDG Consulting for websites and online stores, website support, SEO and marketing, or automation and custom software in Ontario.",
);

const serviceLinks = [
  { id: "websites-ecommerce", label: "Websites & stores" },
  { id: "support", label: "Website support" },
  { id: "analytics-ai", label: "SEO & marketing" },
  { id: "integrations", label: "Automation & software" },
] as const;

export default function ServicesPage() {
  return <>
    <section className="services-intro" aria-labelledby="services-title">
      <div className="shell">
        <div>
          <p className="eyebrow">APDG services</p>
          <h1 id="services-title">Website and software services</h1>
        </div>
        <p>Hire us to build an online store or business website, keep your site running, help customers find you in search, or automate routine work.</p>
      </div>
    </section>
    <nav className="shell services-anchor-nav" aria-label="Explore services">
      {serviceLinks.map(({ id, label }) => <a href={"#" + id} key={id}>{label}<ArrowDownRight size={17} aria-hidden="true" /></a>)}
    </nav>

    <section className="shell service-showcase service-web" id="websites-ecommerce" aria-labelledby="websites-heading">
      <div className="service-showcase-copy">
        <h2 id="websites-heading">Websites &amp; online stores</h2>
        <p>Launch or improve a website, online store, or booking experience.</p>
        <p>We design for mobile, set up search basics, and test key actions such as inquiries, bookings, or checkout.</p>
        <p className="service-offer"><span>Business websites from</span><strong>{formatCad(websitePricing.build)} CAD</strong><small>{introductoryPricingNote} Online stores are quoted separately.</small></p>
        <Link className="button button-dark" href="/pricing">See website pricing <ArrowRight size={17} aria-hidden="true" /></Link>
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
          <h2 id="care-heading">Website support</h2>
          <p>Get help with website maintenance, minor updates, and technical issues.</p>
          <p>Your Managed Care scope confirms hosting, site and form checks, backups, and reporting in writing.</p>
          <p className="service-offer"><span>Managed Care from</span><strong>{formatCad(websitePricing.monthlyCare)}<small>/month</small></strong><small>{introductoryPricingNote}</small></p>
          <Link className="button button-accent" href="/contact?service=support">Discuss website support <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="service-visual"><CareDemo /></div>
      </section>
    </div>

    <section className="shell service-showcase service-growth" id="analytics-ai" aria-labelledby="growth-heading">
      <div className="service-showcase-copy">
        <h2 id="growth-heading">SEO &amp; marketing</h2>
        <p>Help customers find you online and see where your inquiries come from.</p>
        <dl className="service-scope">
          <div><dt>Search visibility</dt><dd>Technical and on-page SEO, local search, and Google Business Profile support.</dd></div>
          <div><dt>Analytics and improvements</dt><dd>With access, we review verified analytics each month and make one agreed improvement. APDG checks any AI-assisted recommendations.</dd></div>
          <div><dt>Content and publishing</dt><dd>A monthly calendar, four branded posts with captions, and publishing on agreed channels with your approval. Advanced campaigns and ad spend are quoted separately.</dd></div>
        </dl>
        <div className="service-growth-offers">
          <p><strong>Growth Partner</strong><span>From {formatCad(websitePricing.growthPartner)}/month · Care plus search and analytics</span></p>
          <p><strong>Marketing &amp; Content</strong><span>From {formatCad(websitePricing.marketingContent)}/month · Website care available separately</span></p>
        </div>
        <p className="fine-print">{introductoryPricingNote}</p>
        <Link className="button button-dark" href="/contact?service=analytics-ai">Discuss SEO and marketing <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="service-visual"><GrowthPreview /></div>
    </section>

    <section className="shell service-showcase service-automation" id="integrations" aria-labelledby="automation-heading">
      <span id="custom-software" className="service-legacy-anchor" />
      <div className="service-showcase-copy">
        <h2 id="automation-heading">Automation &amp; custom software</h2>
        <p>Connect the tools you already use and cut down on manual work.</p>
        <p>Where your tools support it, we can route inquiries, organize purchase orders, or prepare drafts for staff review. We also build custom dashboards and portals.</p>
        <p>Integrations and custom software are individually quoted.</p>
        <Link className="button button-dark" href="/contact?service=integrations">Discuss software or automation <ArrowRight size={17} aria-hidden="true" /></Link>
        <TextLink href="/work#wholesale">Try the purchase-order review</TextLink>
      </div>
      <div className="service-visual"><InquiryWorkflow /></div>
    </section>
    <ProjectCallout />
  </>;
}
