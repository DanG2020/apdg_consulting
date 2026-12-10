"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Check, Clock3 } from "lucide-react";

const visits = {
  intro: {
    name: "Introductory call",
    length: "15 min",
    description: "Ask how appointments work and what to expect.",
    times: ["Tuesday at 9:30 a.m.", "Wednesday at 12:00 p.m.", "Friday at 3:30 p.m."],
  },
  first: {
    name: "First visit",
    length: "60 min",
    description: "A longer appointment to discuss your goals and next steps.",
    times: ["Tuesday at 10:00 a.m.", "Thursday at 11:30 a.m.", "Friday at 2:00 p.m."],
  },
  followUp: {
    name: "Follow-up visit",
    length: "30 min",
    description: "A shorter appointment for returning visitors.",
    times: ["Monday at 1:00 p.m.", "Wednesday at 10:30 a.m.", "Thursday at 3:00 p.m."],
  },
} as const;

type VisitId = keyof typeof visits;
const visitIds = Object.keys(visits) as VisitId[];

export function ClinicBooking() {
  const [visitId, setVisitId] = useState<VisitId>("first");
  const [time, setTime] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const preview = useRef<HTMLHeadingElement>(null);
  const timeHeading = useRef<HTMLLegendElement>(null);
  const visit = visits[visitId];

  useEffect(() => {
    if (showPreview) preview.current?.focus();
  }, [showPreview]);

  function changeVisit(selected: VisitId) {
    setVisitId(selected);
    setTime("");
    setShowPreview(false);
  }

  function chooseAnotherTime() {
    setShowPreview(false);
    requestAnimationFrame(() => timeHeading.current?.focus());
  }

  return <div className="clinic-booking">
    <fieldset className="clinic-visit-types">
      <legend>Visit type</legend>
      {visitIds.map((id) => <label className="clinic-radio clinic-visit" key={id}>
        <input type="radio" name="clinic-visit" value={id} checked={visitId === id} onChange={() => changeVisit(id)} />
        <span className="clinic-visit-label">
          <strong>{visits[id].name}</strong>
          <span>{visits[id].description}</span>
        </span>
        <span className="clinic-duration">{visits[id].length}</span>
      </label>)}
    </fieldset>

    <div className="clinic-time-panel">
      {showPreview ? <div className="clinic-preview">
        <Check className="clinic-panel-icon" size={22} aria-hidden="true" />
        <h3 ref={preview} tabIndex={-1}>Appointment preview</h3>
        <p>{visit.name} · {visit.length}</p>
        <p className="clinic-time"><Clock3 size={16} aria-hidden="true" />{time} Eastern</p>
        <p className="clinic-note">This is a sample only. No appointment was booked.</p>
        <button className="clinic-text-button" type="button" onClick={chooseAnotherTime}>Choose another time</button>
      </div> : <>
        <fieldset className="clinic-time-slots">
          <legend ref={timeHeading} tabIndex={-1}><CalendarDays size={20} aria-hidden="true" /> Sample times</legend>
          <p className="clinic-note">Eastern time · {visit.length}</p>
          {visit.times.map((slot) => <label className="clinic-radio clinic-time-slot" key={slot}>
            <input type="radio" name="clinic-time" value={slot} checked={time === slot} onChange={() => setTime(slot)} />
            <span>{slot}</span>
          </label>)}
        </fieldset>
        <button className="clinic-primary" type="button" disabled={!time} onClick={() => setShowPreview(true)}>
          Preview appointment <ArrowRight size={17} aria-hidden="true" />
        </button>
      </>}
    </div>
  </div>;
}
