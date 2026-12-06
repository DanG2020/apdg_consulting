import type { Metadata } from "next";
import { ProcessExplorer } from "@/components/process-explorer";
import { ProcessScene } from "@/components/process-scene";
import { Action, TextLink } from "@/components/site";
import { processStages } from "@/content/process";
import "./process.css";

export const metadata: Metadata = {
  title: "Our Process",
  description: "Follow a business idea from wireframe to website, connected software, optional AI, and ongoing support with APDG Consulting.",
};

export default function ProcessPage() {
  return (
    <>
      <div className="process-page">
        <ProcessExplorer heading={
          <div className="process-intro">
            <p>Our process</p>
            <h1>From storefront to connected system.</h1>
          </div>
        }>
          <ProcessScene />
        </ProcessExplorer>
      </div>

      <section className="shell section process-details" id="process-details" tabIndex={-1} aria-labelledby="process-details-heading">
        <div className="process-details-intro">
          <p className="eyebrow">Project deliverables</p>
          <h2 id="process-details-heading">What you get at each step.</h2>
          <p>We agree on which stages fit your project and what to tackle first.</p>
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
          <h2>Let’s build what your business needs.</h2>
          <div><Action>Discuss a Project</Action><TextLink href="/work">See project examples</TextLink></div>
        </div>
      </section>
    </>
  );
}
