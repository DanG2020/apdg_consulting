import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryDemos } from "@/content/demos";
import "./clinic-offer.css";

export const metadata: Metadata = {
  title: "Websites & Technology for Ontario Clinics",
  alternates: { canonical: "/industries/clinics" },
  description: "Websites, booking connections, and optional ongoing care for Ontario massage therapy clinics, multidisciplinary practices, and independent wellness practitioners.",
};

const clinicContact = "/contact?service=websites-ecommerce&for=clinic";

const phases = [
  {
    name: "Launch",
    title: "Make it easy to find and book with you.",
    description: "Give your services and practitioners clear pages that work well on phones. Connect visitors to your existing booking platform where supported, and review the basics on your Google Business Profile, such as hours, location, and website links.",
  },
  {
    name: "Care",
    title: "Keep the essentials working.",
    description: "Choose an optional care plan with agreed monitoring, maintenance, and updates. We’ll define what gets checked, who gets notified, and how we’ll help when something needs attention.",
  },
  {
    name: "Improve",
    title: "Find where the booking journey can improve.",
    description: "Add periodic reviews for website activity, booking-link engagement, and local visibility where data is available. Get a short list of changes to consider and a separate scope for work you want to proceed with.",
  },
];

export default function ClinicsPage() {
  const { image, imageAlt } = industryDemos.clinic;

  return (
    <div className="clinic-offer">
      <section className="clinic-offer-hero" aria-labelledby="clinic-offer-title">
        <div className="clinic-offer-hero-copy">
          <p className="clinic-offer-kicker">Websites for Ontario clinics</p>
          <h1 id="clinic-offer-title">A better website for your clinic.</h1>
          <p className="clinic-offer-intro">Give people a clear way to meet your practitioners, choose a service, and find your online booking link.</p>
          <div className="clinic-offer-actions">
            <Link href={clinicContact} className="button button-accent">Discuss a Clinic Project <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/demos/clinic" className="clinic-offer-demo-link">See the Clinic Demo</Link>
          </div>
        </div>
        <div className="clinic-offer-photo">
          <Image src={image} alt={imageAlt} fill sizes="(max-width: 760px) 100vw, 50vw" preload />
        </div>
      </section>

      <section className="shell clinic-offer-section" aria-labelledby="clinic-phases-title">
        <div className="clinic-offer-section-intro">
          <h2 id="clinic-phases-title">From launch to what comes next.</h2>
          <p>For clinics led by registered massage therapists, multidisciplinary practices, naturopaths, and wellness practitioners. Start with the website, then choose the ongoing help your practice needs.</p>
        </div>
        <ol className="clinic-offer-phases" role="list">
          {phases.map(({ name, title, description }, index) => (
            <li key={name}>
              <div className="clinic-offer-phase-label"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{name}</h3></div>
              <p className="clinic-offer-outcome">{title}</p>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="clinic-offer-insights" aria-labelledby="clinic-insights-title">
        <div className="shell clinic-offer-section clinic-offer-insights-layout">
          <div>
            <h2 id="clinic-insights-title">What your website can tell you.</h2>
            <p>We can use AI to help summarize verified site data, then review the findings and recommend practical changes. Reporting and implementation are scoped to the tools and data your clinic can use.</p>
            <p>We can also assess a specific integration or repetitive admin task once we confirm what your systems and provider agreements allow.</p>
          </div>
          <div className="clinic-offer-report">
            <h3>What a review could cover</h3>
            <dl>
              <div><dt>Finding your clinic</dt><dd>Website visits and available local search data.</dd></div>
              <div><dt>Getting to booking</dt><dd>Clicks to your booking platform. Confirmed appointments are a separate measure.</dd></div>
              <div><dt>What to change</dt><dd>Recent updates, technical issues, and the next usability fix to consider.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="shell clinic-offer-section clinic-offer-close" aria-labelledby="clinic-offer-close-title">
        <div>
          <h2 id="clinic-offer-close-title">Let’s talk about your clinic.</h2>
          <p>Tell us about your site and booking setup. We’ll recommend a starting scope and put the quote in writing. Your practitioners review and approve any regulated content before launch.</p>
        </div>
        <Link href={clinicContact} className="button button-dark">Discuss a Clinic Project <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
