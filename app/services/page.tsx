import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageIntro, ProjectCallout, ServiceIcon, TextLink } from "@/components/site";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Services", description: "Explore websites, ecommerce, software, integrations, analytics, security reviews, and ongoing technology support." };

export default function ServicesPage() {
  return <>
    <PageIntro label="Services" title="The right technology for the work you do.">Sell online, connect your systems, or give your team a tool that makes the day easier. We’ll help you scope the work and choose a practical way to build it.</PageIntro>
    <div className="shell section service-layout">
      <nav className="service-index" aria-label="In this section">
        <p className="eyebrow">Explore services</p>
        {services.map((service) => <a href={`#${service.id}`} key={service.id}>{service.title}</a>)}
      </nav>
      <div className="service-details">
        {services.map((service) => <section className="service-detail" id={service.id} key={service.id}>
          <ServiceIcon icon={service.icon} />
          <h2>{service.title}</h2><p>{service.description}</p>
          <ul className="check-list">{service.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
          <div className="service-example"><h3>Example use case</h3><p>{service.example}</p></div>
          <TextLink href={service.id === "support" ? "/pricing#support" : `/contact?service=${service.id}`}>
            {service.id === "support" ? "Compare support plans" : "Discuss this service"}
          </TextLink>
        </section>)}
      </div>
    </div>
    <ProjectCallout />
  </>;
}
