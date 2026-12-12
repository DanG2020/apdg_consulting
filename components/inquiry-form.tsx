"use client";

import { CheckCircle2 } from "lucide-react";
import { type FormEvent, type InputHTMLAttributes, useRef, useState } from "react";
import type { DemoIndustry } from "@/content/demos";
import { undecidedService } from "@/content/inquiry";

type FieldErrors = Record<string, string[] | undefined>;

const inquiryChoices = [
  ["websites-ecommerce", "New website, website improvements, or ecommerce"],
  ["support", "Website care and support"],
  ["analytics-ai", "Marketing, reporting, and growth"],
  ["integrations", "Automation and integrations"],
  ["custom-software", "Custom software"],
  ["security", "Software security review"],
] as const;

function Field({ label, error, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; id: string }) {
  return <div className="field">
    <label htmlFor={id}>{label}{!props.required && <span> (optional)</span>}</label>
    <input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? id + "-error" : undefined} {...props} />
    {error && <p id={id + "-error"} className="field-error">{error}</p>}
  </div>;
}

export function InquiryForm({ initialService, industry, demoLabel, partnerMode, clinicProject = false }: {
  initialService?: string;
  industry?: DemoIndustry;
  demoLabel?: string;
  partnerMode?: "interest" | "introduction";
  clinicProject?: boolean;
}) {
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState("");
  const [reference, setReference] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const errorBox = useRef<HTMLParagraphElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);
  const introduction = partnerMode === "introduction";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const details = Object.fromEntries(new FormData(event.currentTarget));
    inFlight.current = true;
    setPending(true);
    setProblem("");
    setErrors({});
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(details),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (response.ok && typeof result.reference === "string" && result.reference) {
        setReference(result.reference);
        requestAnimationFrame(() => confirmation.current?.focus());
        return;
      }
      setErrors(result.fieldErrors ?? {});
      setProblem(result.message ?? "We couldn’t send your inquiry. Please try again.");
      requestAnimationFrame(() => errorBox.current?.focus());
    } catch {
      setProblem("We couldn’t reach the inquiry service. Your details are still here. Please try again.");
      requestAnimationFrame(() => errorBox.current?.focus());
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  const privacy = introduction
    ? "Share only business details. Include another person’s contact details only with their permission. Keep personal health information out of your message."
    : clinicProject ? "Share business details only. Keep patient and medical information out of your message." : null;
  const descriptionHelp = [privacy && "inquiry-privacy", errors.description && "description-error"].filter(Boolean).join(" ") || undefined;

  if (reference) return <div className="form-card form-confirmation" tabIndex={-1} ref={confirmation}>
    <CheckCircle2 size={35} aria-hidden="true" /><h2>Inquiry received</h2><p>{partnerMode ? "Thank you. APDG will follow up with you about your message." : "Thank you for telling us about your project."}</p><p className="fine-print">Reference {reference}</p>
  </div>;

  return <form className="form-card" action="/api/inquiries" method="post" onSubmit={handleSubmit} aria-busy={pending}>
    <h2>{introduction ? "Send an introduction" : partnerMode ? "Express interest" : "Send a project inquiry"}</h2>
    <p className="form-context">{introduction ? "Use your own name and email so APDG can follow up with you."
      : partnerMode ? "Tell us who you work with and what they typically need."
        : demoLabel ? `You came from our ${demoLabel} demo. Tell us what you’d like for your business.`
          : "Your name, email, and a short description are enough to get started."}</p>
    {industry && <input type="hidden" name="industry" value={industry} />}
    {partnerMode && <input type="hidden" name="intent" value="partner" />}
    <p className={problem ? "form-alert" : "sr-only"} role="alert" tabIndex={-1} ref={errorBox}>{problem}</p>
    <fieldset disabled={pending}>
      <legend className="sr-only">Inquiry details</legend>
      <div className="form-grid">
        <Field label={partnerMode ? "Your name" : "Name"} id="name" autoComplete="name" required maxLength={100} error={errors.name?.[0]} />
        <Field label={partnerMode ? "Your email" : "Email"} id="email" type="email" autoComplete="email" spellCheck={false} required maxLength={254} error={errors.email?.[0]} />
        <Field label={introduction ? "Business you’re introducing" : "Business name"} id="business" autoComplete={introduction ? "off" : "organization"} maxLength={150} error={errors.business?.[0]} />
        <Field label="Business website" id="website" type="url" autoComplete={introduction ? "off" : "url"} placeholder="https://example.ca" maxLength={240} error={errors.website?.[0]} />
        {!partnerMode && <div className="field form-span">
          <label htmlFor="service">What do you need help with?</label>
          <select id="service" name="service" defaultValue={initialService ?? undecidedService} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}>
            <option value={undecidedService}>Not sure yet</option>
            {inquiryChoices.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
          {errors.service && <p id="service-error" className="field-error">{errors.service[0]}</p>}
        </div>}
        <div className="field form-span">
          <label htmlFor="description">{introduction ? "Tell us about the introduction" : partnerMode ? "Tell us about your work" : "Briefly describe your project"}</label>
          {privacy && <p className="fine-print" id="inquiry-privacy">{privacy}</p>}
          <textarea id="description" name="description" required minLength={20} maxLength={3000} rows={4} aria-invalid={!!errors.description} aria-describedby={descriptionHelp} />
          {errors.description && <p id="description-error" className="field-error">{errors.description[0]}</p>}
        </div>
      </div>
      <div className="form-honeypot" aria-hidden="true"><label htmlFor="faxNumber">Leave this field blank</label><input name="faxNumber" id="faxNumber" tabIndex={-1} autoComplete="off" /></div>
      <button className="button button-dark form-submit" type="submit">{pending ? "Sending…" : introduction ? "Send Introduction" : "Send Inquiry"}</button>
    </fieldset>
    <p className="fine-print">We’ll use your details to respond to your inquiry.{!partnerMode && " If you arrived through a partner link, we may record the introduction."}</p>
    <noscript><p className="fine-print">Enable JavaScript to submit your inquiry.</p></noscript>
  </form>;
}
