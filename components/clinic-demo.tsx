import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Plus, Sprout } from "lucide-react";
import { ClinicBooking } from "@/components/clinic-booking";
import { industryDemos } from "@/content/demos";
import "./clinic-demo.css";

const exampleTeam = [
  { name: "Maya Ellis", description: "Maya welcomes first-time visitors and explains what to expect at their first appointment.", bookingLink: true },
  { name: "Avery Chen", description: "Avery helps visitors with scheduling, accessibility questions, and directions to the clinic.", bookingLink: false },
];

const questions = [
  {
    title: "What does an introductory call cover?",
    answer: "In this example, the call is a chance to ask how the practice works, what an appointment includes, and how to prepare for a first visit.",
  },
  {
    title: "How do I choose an appointment?",
    answer: "New visitors can preview a first visit or a short introductory call. The follow-up option shows how returning visitors could choose a shorter appointment.",
  },
  {
    title: "Does the preview make an appointment?",
    answer: "Alderline is a fictional clinic. The preview uses sample times and does not make appointments, take payment, or collect personal or health information.",
  },
];

export function ClinicDemo({ projectHref }: { projectHref: string }) {
  const demo = industryDemos.clinic;
  return <div className="clinic-demo">
    <div className="clinic-nav clinic-wrap">
      <a className="clinic-wordmark" href="#alderline-top">
        <Sprout aria-hidden="true" size={23} strokeWidth={1.65} /> <span>Alderline Clinic</span>
      </a>
      <nav aria-label="Alderline Clinic">
        <a href="#clinic-booking">Visit types</a>
        <a href="#clinic-team">Team</a>
        <a href="#clinic-questions">FAQs</a>
      </nav>
    </div>

    <section className="clinic-hero" id="alderline-top" aria-labelledby="clinic-title">
      <div className="clinic-wrap clinic-hero-copy">
        <p className="clinic-kicker">Fictional naturopathic clinic</p>
        <h1 id="clinic-title">Alderline<br />Clinic.</h1>
        <p className="clinic-hero-intro">See what a first visit looks like and try a simple online appointment preview.</p>
        <a href="#clinic-booking" className="clinic-primary">Try the booking demo <ArrowDownRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="clinic-hero-photo">
        <Image src={demo.image} alt={demo.imageAlt} fill preload sizes="(max-width: 700px) 100vw, 52vw" />
      </div>
    </section>

    <section id="clinic-booking" className="clinic-wrap clinic-booking-section" aria-labelledby="clinic-booking-title">
      <header className="clinic-section-intro">
        <h2 id="clinic-booking-title">Find your visit.</h2>
        <p>Compare visit types and choose a sample time. No appointment is made, and there’s nothing personal to enter.</p>
      </header>
      <ClinicBooking />
    </section>

    <section className="clinic-wrap clinic-demo-team" id="clinic-team" aria-labelledby="clinic-team-title">
      <header className="clinic-section-intro">
        <h2 id="clinic-team-title">Meet the example team.</h2>
        <p>Fictional profiles show how a practice can introduce its team and guide visitors to the right next step.</p>
      </header>
      <div className="clinic-demo-profiles">
        {exampleTeam.map(({ name, description, bookingLink }) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>{description}</p>
            {bookingLink && <a href="#clinic-booking" className="clinic-profile-link">Preview booking options</a>}
          </article>
        ))}
      </div>
    </section>

    <section className="clinic-questions" id="clinic-questions" aria-labelledby="clinic-questions-title">
      <div className="clinic-wrap clinic-questions-inner">
        <h2 id="clinic-questions-title">Before your visit.</h2>
        <div>
          {questions.map(({ title, answer }) => <details key={title}>
            <summary>{title}<Plus size={18} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section className="clinic-wrap clinic-project" aria-labelledby="clinic-project-title">
      <div>
        <h2 id="clinic-project-title">Run a clinic?</h2>
        <p>Talk to APDG about a website that explains your services and connects to the booking system you already use.</p>
      </div>
      <Link href={projectHref} className="clinic-primary">Discuss a Clinic Website <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>
  </div>;
}
