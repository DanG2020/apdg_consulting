import type { Metadata } from "next";
import { ProcessExplorer } from "@/components/process-explorer";
import { ProcessFinale, ProcessScene } from "@/components/process-scene";
import { Action, TextLink } from "@/components/site";
import { processStages } from "@/content/process";
import "./process.css";

export const metadata: Metadata = {
  title: "How We Build",
  alternates: { canonical: "/process" },
  description: "Follow a business idea from wireframe to website, connected software, optional AI, and ongoing support with APDG Consulting.",
};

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
