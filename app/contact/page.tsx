import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { TeamPortrait } from "@/components/team-portrait";
import { industryDemos, isDemoIndustry } from "@/content/demos";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { team } from "@/content/team";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Talk to APDG about a website, software project, ongoing technical care, or business automation.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[]; demo?: string | string[]; for?: string | string[]; intent?: string | string[] }>;
}) {
  const { service, demo, for: audience, intent } = await searchParams;
  const partnerMode = intent === "partner" ? (audience === "introduction" ? "introduction" : "interest") : undefined;
  const industry = !partnerMode && isDemoIndustry(demo) ? demo : undefined;
  const clinicProject = industry === "clinic" || (!partnerMode && !industry && audience === "clinic");
  const initialService = services.find(({ id }) => id === service)?.id ?? (industry ? "websites-ecommerce" : undefined);
  const firstContact = team[0];

  const headline = partnerMode === "introduction" ? "Introduce a business to APDG."
    : partnerMode ? "Let’s talk about partnering."
    : clinicProject ? "Let’s talk about your clinic project."
    : "Tell us what you’re working on.";

  return <div className="market-contact">
    <div className="shell contact-layout contact-split">
      <div>
        <p className="market-label">{partnerMode ? "APDG Referral Partners" : "Start a Project"}</p>
        <h1>{headline}</h1>
        <p className="intro-copy">{partnerMode === "introduction"
          ? "Use your own contact details. Describe the business and what they need. Get the owner’s permission before sharing their contact details."
          : partnerMode
            ? "Tell us who you work with and the kinds of introductions you have in mind."
            : clinicProject
              ? "Tell us about your practice’s website or booking setup."
              : "A few lines about your business and what you want to improve are enough to get started."}</p>
        <aside className="contact-person">
          <div className="contact-person-photo"><TeamPortrait member={firstContact} compact /></div>
          <div><p>Your first conversation is with</p><h2>{firstContact.name}</h2><p>{firstContact.title}</p></div>
        </aside>
        <section className="market-contact-next">
          <h2>What happens next</h2>
          <p>{partnerMode
            ? "We’ll follow up with you to discuss the program or check the introduction under the written referral terms."
            : "We’ll arrange an introductory conversation. If there’s a fit, you’ll get a written scope and quote before work begins."}</p>
        </section>
        <p className="contact-region"><MapPin size={17} aria-hidden="true" />{company.serviceArea}</p>
        {company.email && <p><a className="text-link" href={`mailto:${company.email}`}>{company.email}</a></p>}
        {company.phone && <p><a className="text-link" href={`tel:${company.phone}`}>{company.phone}</a></p>}
      </div>
      <InquiryForm initialService={initialService} industry={industry} demoLabel={industry ? industryDemos[industry].industry : undefined} partnerMode={partnerMode} clinicProject={clinicProject} />
    </div>
  </div>;
}
