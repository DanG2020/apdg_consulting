"use client";

import { CheckCircle2 } from "lucide-react";
import { type FormEvent, type InputHTMLAttributes, useRef, useState } from "react";
import type { DemoIndustry } from "@/content/demos";
import { assessmentService, budgetOptions, undecidedService } from "@/content/inquiry";
import { services } from "@/content/services";

type FieldErrors = Record<string, string[] | undefined>;

function Field({ label, error, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; id: string }) {
  return <div className="field">
    <label htmlFor={id}>{label}{!props.required && <span> (optional)</span>}</label>
    <input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? id + "-error" : undefined} {...props} />
    {error && <p id={id + "-error"} className="field-error">{error}</p>}
  </div>;
}

export function InquiryForm({ initialService, industry, demoLabel, partnerInterest = false, partnerIntroduction = false, clinicProject = false, sourceRoute }: {
  initialService?:string; industry?:DemoIndustry; demoLabel?:string; partnerInterest?:boolean; partnerIntroduction?:boolean; clinicProject?:boolean;
  sourceRoute?:"/pricing";
}) {
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState("");
  const [reference, setReference] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const errorBox = useRef<HTMLParagraphElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const optionalFields = useRef<HTMLDetailsElement>(null);
  const inFlight = useRef(false);
  const submission = useRef<{ body: string; key: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const details = Object.fromEntries(new FormData(form));
    inFlight.current = true;
    setPending(true);
    setProblem("");
    setErrors({});
    try {
      const body = JSON.stringify(details);
      if (submission.current?.body !== body) submission.current = { body, key: crypto.randomUUID() };
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": submission.current.key },
        body,
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (response.ok && typeof result.reference === "string" && result.reference) {
        setReference(result.reference);
        requestAnimationFrame(() => confirmation.current?.focus());
        return;
      }
      setErrors(result.fieldErrors ?? {});
      const optional = optionalFields.current;
      if (optional && ["business", "website", "service", "budget"].some((field) => result.fieldErrors?.[field])) {
        optional.open = true;
      }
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

  const privacyId = partnerIntroduction ? "introduction-privacy" : clinicProject ? "clinic-inquiry-privacy" : undefined;
  const descriptionHelp = [privacyId, errors.description && "description-error"].filter(Boolean).join(" ") || undefined;

  if (reference) return <div className="form-card form-confirmation" tabIndex={-1} ref={confirmation}>
    <CheckCircle2 size={35} aria-hidden="true" /><h2>Inquiry received</h2><p>{partnerInterest ? "Thank you for your interest in partnering with APDG." : "Thank you for telling us about your project."}</p><p className="fine-print">Reference {reference}</p>
  </div>;

  return <form className="form-card" action="/api/inquiries" method="post" onSubmit={handleSubmit} aria-busy={pending}>
    <h2>{partnerIntroduction ? "Send an introduction" : partnerInterest ? "Ask about becoming a referral partner" : "Send an inquiry"}</h2>
    <p className="form-context">{partnerIntroduction ? "Use your own name and email so APDG can follow up with you." : partnerInterest ? "Tell us who you work with and the kinds of businesses you might introduce." : demoLabel ? `You came from our ${demoLabel} demo. Tell us what you’d like for your business.` : "Your name, email, and a short project description are enough to get started."}</p>
    {industry && <input type="hidden" name="industry" value={industry} />}
    {sourceRoute && <input type="hidden" name="sourceRoute" value={sourceRoute} />}
    {partnerInterest && <input type="hidden" name="intent" value="partner" />}
    <p className={problem ? "form-alert" : "sr-only"} role="alert" tabIndex={-1} ref={errorBox}>{problem}</p>
    <fieldset disabled={pending}>
      <legend className="sr-only">Consultation request</legend>
      <div className="form-grid">
        <Field label="Name" id="name" autoComplete="name" required maxLength={100} error={errors.name?.[0]} />
        <Field label="Email" id="email" type="email" autoComplete="email" spellCheck={false} required maxLength={254} error={errors.email?.[0]} />
        <div className="field form-span">
          <label htmlFor="description">{partnerIntroduction ? "Tell us about the introduction" : partnerInterest ? "Tell us about your work" : "What would you like help with?"}</label>
          {partnerIntroduction && <p className="fine-print" id="introduction-privacy">Share only business details. Include another person’s contact details only with their permission. Keep personal health information out of your message.</p>}
          {clinicProject && <p className="fine-print" id="clinic-inquiry-privacy">Send business details only. Keep patient and medical information out of your message.</p>}
          <textarea id="description" name="description" required minLength={20} maxLength={3000} rows={5} placeholder={partnerIntroduction ? "Describe the business and what it needs help with." : partnerInterest ? "For example, I advise independent retailers on their day-to-day operations." : "Tell us what you’re working on or what needs fixing."} aria-invalid={!!errors.description} aria-describedby={descriptionHelp} />
          {errors.description && <p id="description-error" className="field-error">{errors.description[0]}</p>}
        </div>
      </div>
      <details className="inquiry-details" ref={optionalFields}>
        <summary>Additional details <span>{initialService ? "(service preselected)" : "(optional)"}</span></summary>
        <div className="form-grid">
          <Field label="Business name" id="business" autoComplete="organization" maxLength={150} error={errors.business?.[0]} />
          <Field label="Business website" id="website" type="url" autoComplete="url" placeholder="https://" maxLength={240} error={errors.website?.[0]} />
          <div className="field">
            <label htmlFor="service">Service interested in</label>
            <select id="service" name="service" defaultValue={initialService ?? ""} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}>
              <option value="">Select a service</option>
              {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
              {!partnerInterest && <option value={assessmentService.id}>{assessmentService.title}</option>}
              <option value={undecidedService}>Not sure yet</option>
            </select>
            {errors.service && <p id="service-error" className="field-error">{errors.service[0]}</p>}
          </div>
          <div className="field">
            <label htmlFor="budget">Approximate budget (CAD)</label>
            <select id="budget" name="budget" defaultValue="" aria-invalid={!!errors.budget} aria-describedby={errors.budget ? "budget-error" : undefined}>
              <option value="">Select a range</option>
              {budgetOptions.map((budget) => <option key={budget}>{budget}</option>)}
            </select>
            {errors.budget && <p id="budget-error" className="field-error">{errors.budget[0]}</p>}
          </div>
        </div>
      </details>
      <div className="form-honeypot" aria-hidden="true"><label htmlFor="faxNumber">Leave this field blank</label><input name="faxNumber" id="faxNumber" tabIndex={-1} autoComplete="off" /></div>
      <button className="button button-dark form-submit" type="submit">{pending ? "Sending inquiry…" : partnerIntroduction ? "Send Introduction" : "Send Inquiry"}</button>
    </fieldset>
    <p className="fine-print">We’ll use your details to respond to your inquiry. If you arrived through a partner link, we may record the introduction.</p>
    <noscript><p className="fine-print">Enable JavaScript to submit the consultation form.</p></noscript>
  </form>;
}
