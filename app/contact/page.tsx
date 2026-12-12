import { pageMetadata } from "@/lib/page-metadata";
import { MapPin } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { TeamPortrait } from "@/components/team-portrait";
import { industryDemos, isDemoIndustry } from "@/content/demos";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { team } from "@/content/team";

export const metadata = pageMetadata("/contact", "Contact / Get a Quote", "Talk to APDG about a new website, a website review, ongoing care, marketing, software, or automation.");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; demo?: string | string[]; for?: string | string[]; intent?: string | string[] }> }) {
  const { service, demo, for: audience, intent } = await searchParams;
  const partnerInterest = intent === "partner";
  const partnerIntroduction = partnerInterest && audience === "introduction";
  const industry = !partnerInterest && isDemoIndustry(demo) ? demo : undefined;
  const clinicProject = industry === "clinic" || (!partnerInterest && !industry && audience === "clinic");
  const websiteReview = !partnerInterest && !industry && audience === "website-review";
  const initialService = websiteReview ? "websites-ecommerce" : services.find(({ id }) => id === service)?.id ?? (industry ? "websites-ecommerce" : undefined);
  const firstContact = team[0];

  return <>
    <div className="contact-background">
      <div className="shell section contact-layout contact-split">
        <div>
          <p className="eyebrow">Contact APDG</p>
          {clinicProject ? <>
            <h1>{industry === "clinic" ? "Let’s talk about your clinic website." : "Let’s talk about your clinic project."}</h1>
            <p className="intro-copy">Tell us about your practice’s website or booking setup.</p>
          </> : websiteReview ? <>
            <h1>Request a website review.</h1>
            <p className="intro-copy">Tell us what you’d like to improve. Include your site address under Additional details so we can review it with you.</p>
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
        <InquiryForm initialService={initialService} industry={industry} demoLabel={industry ? industryDemos[industry].industry : undefined} partnerInterest={partnerInterest} partnerIntroduction={partnerIntroduction} clinicProject={clinicProject} />
      </div>
    </div>
  </>;
}
