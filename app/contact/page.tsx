import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { PageIntro } from "@/components/site";
import { company } from "@/content/company";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Contact / Get a Quote", description: "Request a free consultation for your website, software, ecommerce, or integration project in Ontario." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const initialService = services.find(({ id }) => id === service)?.id;

  return <>
    <PageIntro label="Contact" title="Let’s talk about your next project.">Tell us what you’re trying to improve. We’ll start with a conversation about the work, your budget, and the right next step.</PageIntro>
    <div className="shell section contact-layout">
      <InquiryForm initialService={initialService} />
      <aside className="contact-aside">
        <div><MapPin size={23} aria-hidden="true" /><h2>Based in Ontario.</h2><p>We work with businesses across the {company.serviceArea}.</p>
          {company.email && <p><a className="text-link" href={`mailto:${company.email}`}>{company.email}</a></p>}
          {company.phone && <p><a className="text-link" href={`tel:${company.phone}`}>{company.phone}</a></p>}
        </div>
        <div><h2>What happens next?</h2><p>We review your request, talk through your goals, and agree on the deliverables and price before work begins.</p></div>
      </aside>
    </div>
  </>;
}
