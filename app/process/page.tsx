import { pageMetadata } from "@/lib/page-metadata";
import { ProcessExplorer } from "@/components/process-explorer";
import { ProcessFinale, ProcessScene } from "@/components/process-scene";
import { Action, TextLink } from "@/components/site";
import { processStages } from "@/content/process";
import "./process.css";

export const metadata = pageMetadata("/process", "How We Build", "Follow a business idea from design and development to launch, connected software, and ongoing support with APDG Consulting.");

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
          <p className="eyebrow">Project deliverables</p>
          <h2 id="process-details-heading">What you get at each step.</h2>
          <p>We agree on which stages fit your project and what to tackle first.</p>
          <div className="process-standard">
            <h3>APDG Engineering Standard</h3>
            <ul role="list">
              <li>Keep pages fast, accessible, and easy to find in search.</li>
              <li>Check access and integrations so the system is safe to maintain.</li>
              <li>Automate checks where practical, then verify key customer journeys after deployment.</li>
              <li>Document ownership and handover. For managed systems, agree on monitoring and use measured results to guide changes.</li>
            </ul>
          </div>
        </div>
        <ol>
          {processStages.map((stage) => (
            <li key={stage.id} id={'process-' + stage.id} tabIndex={-1}>
              <h3>{stage.label}</h3>
              <p>{stage.description}</p>
              <p><strong>{stage.handoff}</strong></p>
            </li>
          ))}
        </ol>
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
