import { ArrowRight, Check } from "lucide-react";
import { PageIntro, ProjectCallout, ServiceIcon, TextLink } from "@/components/site";
import { capabilities } from "@/content/capabilities";
import { pageMetadata } from "@/lib/page-metadata";
import { getPricingPreview } from "@/content/pricing-preview";
import { formatCad } from "@/lib/cad";
import "./services.css";

export const metadata = pageMetadata("/services", "Services", "Websites, managed care, marketing and growth, and custom business systems for Ontario small and midsize businesses.");

export default function ServicesPage() {
  const preview = getPricingPreview();
  return <>
    <PageIntro label="Services" title="Start with what you need to improve.">Build or improve your website, get ongoing care and marketing support, or connect the tools your team uses every day.</PageIntro>
    <div className="shell section service-layout">
      <nav className="service-index" aria-label="In this section">
        <p className="eyebrow">Explore services</p>
        {capabilities.map(({ id, title }) => <a href={"#" + id} key={id}>{title}</a>)}
      </nav>
      <div className="service-details">
        {capabilities.map(({ id, title, icon, summary, examples, outcome, link, inquiry }) => (
          <section className="service-detail capability-detail" id={id} key={id}>
            {id === "support" && <span id="security" />}
            {id === "integrations" && <span id="custom-software" />}
            <div className="capability-heading"><ServiceIcon icon={icon} /><h2>{title}</h2></div>
            <p className="capability-summary">{summary}</p>
            <ul className="check-list" role="list">{examples.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
            <p>{outcome}</p>
            <div className="capability-actions">
              <TextLink href={link.href}>{link.label} <ArrowRight size={15} aria-hidden="true" /></TextLink>
              <TextLink href={id === "websites-ecommerce" ? "/pricing" : "/contact?service=" + id}>{id === "websites-ecommerce" ? "Compare website pricing" : inquiry}</TextLink>
              {id === "websites-ecommerce" && <TextLink href="/process#process-details">See the project timeline</TextLink>}
            </div>
            {id === "websites-ecommerce" && <div className="service-commercial-note">
              {preview && <p>Websites from <strong>{formatCad(preview.build)} CAD</strong>, with flexible payments through Managed Launch.</p>}
              <TextLink href="/contact?for=website-review">Already have a website? Let’s improve it.</TextLink>
            </div>}
          </section>
        ))}
      </div>
    </div>
    <ProjectCallout />
  </>;
}
