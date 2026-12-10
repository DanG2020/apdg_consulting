import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { TeamPortrait } from "@/components/team-portrait";
import { industryDemos, isDemoIndustry } from "@/content/demos";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { team } from "@/content/team";

export const metadata: Metadata = { title: "Contact / Get a Quote", description: "Request a free consultation for your website, software, ecommerce, or integration project in Ontario." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; demo?: string | string[]; intent?: string | string[] }> }) {
  const { service, demo, intent } = await searchParams;
  const clinicProject = demo === "clinic" && intent !== "partner";
  const industry = isDemoIndustry(demo) && demo !== "clinic" ? demo : undefined;
  const partnerInterest = intent==="partner";
  const initialService = services.find(({ id }) => id === service)?.id ?? (industry || clinicProject ? "websites-ecommerce" : undefined);
  const firstContact = team[0];

  return <>
    <div className="contact-background">
      <div className="shell section contact-layout contact-split">
        <div>
          <p className="eyebrow">Contact APDG</p>
          {clinicProject ? <>
            <h1>Let’s talk about your clinic website.</h1>
            <p className="intro-copy">Tell us about your practice’s website or booking setup. Please keep patient details and medical information out of your message.</p>
          </> : <>
            <h1>{initialService === "support" ? "Tell us what needs attention." : "Let’s talk about what you need."}</h1>
            <p className="intro-copy">Tell us what you’re trying to improve. We’ll clarify the scope and let you know what a first step could look like.</p>
          </>}
          <aside className="contact-person">
            <div className="contact-person-photo"><TeamPortrait member={firstContact} compact /></div>
            <div><p>Your first conversation is with</p><h2>{firstContact.name}</h2><p>{firstContact.title}</p></div>
          </aside>
          <p className="contact-region"><MapPin size={17} aria-hidden="true" />{company.serviceArea}</p>
          {company.email && <p><a className="text-link" href={`mailto:${company.email}`}>{company.email}</a></p>}
          {company.phone && <p><a className="text-link" href={`tel:${company.phone}`}>{company.phone}</a></p>}
        </div>
        <InquiryForm initialService={initialService} industry={industry} demoLabel={industry ? industryDemos[industry].industry : undefined} partnerInterest={partnerInterest} />
      </div>
    </div>
  </>;
}
