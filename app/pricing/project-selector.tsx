"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { useLayoutEffect, useRef, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";

type ProjectOption = {
  id: string;
  label: string;
  title: string;
  startingPrice: string;
  fragments: readonly string[];
  panel: ReactNode;
};

const selectionChange = "apdg:pricing-selection";

function subscribe(callback: () => void) {
  window.addEventListener(selectionChange, callback);
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(selectionChange, callback);
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function getFragment() {
  return window.location.hash.slice(1);
}

function getServerFragment() {
  return null;
}

export function ProjectSelector({ options }: { options: ProjectOption[] }) {
  const fragment = useSyncExternalStore(subscribe, getFragment, getServerFragment);
  const active = options.find(({ fragments }) => fragment !== null && fragments.includes(fragment)) ?? options[0];
  const selector = useRef<HTMLDivElement>(null);
  const enhanced = fragment !== null;

  useLayoutEffect(() => {
    // The inactive panels reserve their collapsed space so changing goals keeps the quote in place.
    selector.current?.querySelectorAll<HTMLDetailsElement>(".pricing-panel[inert] details[open]").forEach((details) => {
      details.open = false;
    });

    if (!fragment) return;
    const offering = document.getElementById(fragment);
    if (!offering?.classList.contains("pricing-offering")) return;

    const disclosure = offering.querySelector("details");
    if (disclosure) disclosure.open = true;
  }, [fragment]);

  function select(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (getFragment() === id) return;
    window.history.pushState(null, "", `#${id}`);
    window.dispatchEvent(new Event(selectionChange));
  }

  return (
    <div className="pricing-selector" data-enhanced={enhanced || undefined} ref={selector}>
      <div className="pricing-goal-menu">
        <nav className="pricing-goals" aria-label="Choose a project goal">
          {options.map(({ id, label, startingPrice }) => (
            <a className="pricing-goal" href={`#${id}`} aria-current={active.id === id ? "true" : undefined} onClick={(event) => select(event, id)} key={id}>
              <strong>{label}</strong>
              <span>From {startingPrice} CAD</span>
              <ArrowRight className="pricing-goal-arrow" size={17} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <a className="pricing-support-jump" href="#support">See optional ongoing support <ArrowDown size={15} aria-hidden="true" /></a>
      </div>
      <div className="pricing-panel-stack">
        <p className="sr-only" role="status">{enhanced && fragment ? `${active.title} pricing is shown.` : ""}</p>
        {options.map(({ id, panel }) => (
          <div className="pricing-panel" id={id} key={id} inert={enhanced && active.id !== id}>
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
