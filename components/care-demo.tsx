"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleAlert, Clock3, Globe, ShieldCheck } from "lucide-react";
import "./care-demo.css";

const stages = [
  {
    label: "Issue detected", time: "9:12 a.m.", title: "The site loads. The quote form fails.",
    detail: "The homepage check passed. A separate sample submission stopped before the confirmation screen.",
    note: "Flag the quote request path for review.",
    form: "Failed",
  },
  {
    label: "In review", time: "9:24 a.m.", title: "A recent change explains the failure.",
    detail: "The updated form expected a new field, but the receiving workflow still used the previous format.",
    note: "Restore the last working form and verify delivery.",
    form: "In review",
  },
  {
    label: "Recovery verified", time: "9:42 a.m.", title: "A test quote request gets through.",
    detail: "A test submission reached the example inbox and displayed the confirmation screen on mobile and desktop.",
    note: "Record the change and schedule a follow-up check.",
    form: "Passed",
  },
] as const;

export function CareDemo() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  const recovered = active === stages.length - 1;
  const Status = recovered ? Check : CircleAlert;

  return <section className="care-report" aria-label="Interactive managed care example">
    <header className="care-report-header">
      <div><p>Sample care report</p><h3>Northline Home Services</h3></div>
      <span className="care-sample-label">Fictional data</span>
    </header>
    <div className="care-report-content">
      <div className="care-timeline" role="group" aria-label="Incident timeline">
        {stages.map(({ label, time }, index) => <button key={label} type="button" onClick={() => setActive(index)} aria-pressed={active === index}>
          <span className="care-timeline-dot" aria-hidden="true" /><span>{label}<small>{time}</small></span>
        </button>)}
      </div>
      <div className="care-incident" aria-live="polite">
        <div className={"care-observation " + (recovered ? "care-observation-recovered" : "")}>
          <Status size={19} aria-hidden="true" />
          <div><h4>{stage.title}</h4><p>{stage.detail}</p></div>
        </div>
        <ul className="care-checks" role="list" aria-label="Illustrative checks">
          <li><Globe size={16} aria-hidden="true" /><span>Homepage</span><strong>Available</strong></li>
          <li><Status size={16} aria-hidden="true" /><span>Quote request</span><strong className={recovered ? "" : "care-issue"}>{stage.form}</strong></li>
          <li><ShieldCheck size={16} aria-hidden="true" /><span>HTTPS certificate</span><strong>Valid</strong></li>
        </ul>
        <p className="care-next-step"><ArrowRight size={16} aria-hidden="true" />{stage.note}</p>
      </div>
    </div>
    <footer className="care-report-footer"><Clock3 size={15} aria-hidden="true" />Illustrative timeline. No live checks or messages.</footer>
  </section>;
}
