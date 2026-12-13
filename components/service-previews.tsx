"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const periods = {
  current: { visits: [482, 601, 658, 740], inquiries: 124, next: "Review mobile inquiry completion on the service pages attracting the most visitors." },
  previous: { visits: [433, 530, 544, 661], inquiries: 96, next: "Check which search terms bring people to your estimate and booking pages." },
};

const number = new Intl.NumberFormat("en-CA");
const percentage = new Intl.NumberFormat("en-CA", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function GrowthPreview() {
  const [period, setPeriod] = useState<keyof typeof periods>("current");
  const { visits, inquiries, next } = periods[period];
  const total = visits.reduce((sum, value) => sum + value, 0);

  return <section className="growth-preview" aria-label="Illustrative marketing report">
    <header>
      <div><p>Fictional sample report</p><h3>Your business online</h3></div>
      <label>Period
        <select value={period} onChange={event => setPeriod(event.currentTarget.value === "previous" ? "previous" : "current")}>
          <option value="current">This month</option><option value="previous">Previous month</option>
        </select>
      </label>
    </header>
    <div aria-live="polite" aria-atomic="true">
      <dl className="growth-metrics">
        <div><dt>Website visits</dt><dd>{number.format(total)}</dd></div>
        <div><dt>Inquiries</dt><dd>{number.format(inquiries)}</dd></div>
        <div><dt>Visit-to-inquiry rate</dt><dd>{percentage.format(inquiries / total)}</dd></div>
      </dl>
      <ol className="growth-bars" aria-label="Visits by week" role="list">
        {visits.map((visitsThatWeek, index) => <li key={index}>
          <strong>{number.format(visitsThatWeek)}</strong><span aria-hidden="true"><i style={{ height: visitsThatWeek / 8 + "%" }} /></span><small>Week {index + 1}</small>
        </li>)}
      </ol>
      <div className="growth-insight"><h4>Example AI-assisted recommendation</h4><p>{next} APDG reviews recommendations before sharing them.</p></div>
    </div>
  </section>;
}

const workflow = [
  { title: "Inquiry received", detail: "The original message stays attached for context." },
  { title: "Details extracted", detail: "Project: kitchen renovation. Location: Vaughan. Timing: March. Requested next step: arrange an estimate." },
  { title: "Lead organized", detail: "The sample CRM record includes the project details and source message. Missing contact information stays unfilled." },
  { title: "Follow-up prepared", detail: "Suggested reply: Thanks for getting in touch. What days work for a call about your March renovation? A team member can review or revise it." },
] as const;

export function InquiryWorkflow() {
  const [active, setActive] = useState(0);
  const complete = active === workflow.length - 1;

  return <section className="workflow-preview" aria-label="Simulated inquiry workflow">
    <header><p>Fictional sample workflow</p><h3>From inquiry to organized lead</h3></header>
    <blockquote>“I’m looking to renovate my kitchen in March. We’re in Vaughan and would like to arrange an estimate.”</blockquote>
    <ol className="workflow-steps" role="list">
      {workflow.map(({ title }, index) => <li aria-current={index === active ? "step" : undefined} key={title}>
        <span aria-hidden="true">{index < active ? <Check size={14} /> : index + 1}</span>{title}
      </li>)}
    </ol>
    <div className="workflow-result" aria-live="polite" aria-atomic="true">
      <strong>{workflow[active].title}</strong><p>{workflow[active].detail}</p>
    </div>
    <button type="button" className="button button-dark" onClick={() => setActive(complete ? 0 : active + 1)}>
      {complete ? "Reset example" : "Run next step"} <ArrowRight size={16} aria-hidden="true" />
    </button>
    <p className="workflow-note">Simulated steps. No information is stored or sent.</p>
  </section>;
}
