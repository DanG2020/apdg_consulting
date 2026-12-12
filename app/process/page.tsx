import { Check, Clock3 } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { ProcessExplorer } from "@/components/process-explorer";
import { ProcessFinale, ProcessScene } from "@/components/process-scene";
import { Action, TextLink } from "@/components/site";
import { projectDelivery, typicalWebsiteDelivery } from "@/content/project-delivery";
import { processStages } from "@/content/process";
import "./process.css";

export const metadata = pageMetadata("/process", "How We Build", "See how an APDG website goes from discovery and design through development, testing, launch, and ongoing care.");

const engineeringStandard = [
  ["Mobile-first and accessible", "We design for small screens and check keyboard use, contrast, and readability."],
  ["Performance and search", "We optimize important pages and structure them so search engines can understand them."],
  ["Responsible security", "We check access, dependencies, and integrations where they apply to your project."],
  ["Tested customer journeys", "We verify the actions your business relies on, such as inquiries and bookings."],
  ["Useful analytics", "We configure agreed measurements so you can see how people use the site."],
  ["Clear handover", "We document ownership and the parts your team needs to maintain."],
];

export default function ProcessPage() {
  return (
    <>
      <div className="process-page">
        <ProcessExplorer heading={
          <div className="process-intro">
            <p>How we build</p>
            <h1>From idea to infrastructure.</h1>
          </div>
        }>
          <ProcessScene />
          <ProcessFinale />
        </ProcessExplorer>
      </div>

      <section className="shell section process-details" id="process-details" tabIndex={-1} aria-labelledby="process-details-heading">
        <div className="process-details-intro">
          <h2 id="process-details-heading">From your first conversation to launch.</h2>
          <div className="process-estimate">
            <Clock3 size={21} aria-hidden="true" />
            <p><strong>{typicalWebsiteDelivery}</strong><span>Illustrative schedule for a standard business website</span></p>
          </div>
          <p>We confirm timing during discovery based on complexity, content readiness, your feedback, and our availability.</p>
          <TextLink href="/pricing">Compare website pricing</TextLink>
        </div>
        <ol className="project-timeline" role="list">
          {projectDelivery.map(({ id, title, activity, handoff }, index) => (
            <li key={id}>
              <span className="project-timeline-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{activity}</p>
                <p className="project-handoff"><span>You receive</span>{handoff}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="process-standard">
          <h3>APDG Engineering Standard</h3>
          <ul role="list">
            {engineeringStandard.map(([name, description]) => <li key={name}><Check size={16} aria-hidden="true" /><div><strong>{name}</strong><p>{description}</p></div></li>)}
          </ul>
        </div>
      </section>
      <section className="shell section process-example-notes" aria-label="Walkthrough stage notes">
        {processStages.map(stage => (
          <article className="process-example-note" key={stage.id} id={"process-" + stage.id} tabIndex={-1}>
            <h2>{stage.label}</h2>
            <p>{stage.description}</p>
            <p><strong>{stage.handoff}</strong></p>
            <TextLink href="#process-film">Back to the walkthrough</TextLink>
          </article>
        ))}
      </section>
      <section className="process-contact">
        <div className="shell section">
          <h2>Your business evolves. We build alongside it.</h2>
          <div><Action>Start Your Project</Action><TextLink href="/work">Explore our work</TextLink></div>
        </div>
      </section>
    </>
  );
}
