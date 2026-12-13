"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { assembleProcessFilm, checkoutConfirmationOffset, processChapterLength, stagePreviewOffsets } from "@/components/process-timeline";
import { processStages } from "@/content/process";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const last = processStages.length - 1;
const preferenceKey = "apdg-how-we-build-motion";
let sessionPaused = false;

function readPause() {
  try { return localStorage.getItem(preferenceKey) === "paused"; } catch { return sessionPaused; }
}

function watchPause(notify: () => void) {
  window.addEventListener(preferenceKey, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(preferenceKey, notify);
    window.removeEventListener("storage", notify);
  };
}

function setPaused(paused: boolean) {
  sessionPaused = paused;
  try {
    if (paused) localStorage.setItem(preferenceKey, "paused");
    else localStorage.removeItem(preferenceKey);
  } catch { /* Retain the choice in this tab. */ }
  window.dispatchEvent(new Event(preferenceKey));
}

export function ProcessExplorer({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const scope = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const controls = useRef<(HTMLAnchorElement | null)[]>([]);
  const activeIndex = useRef(0);
  const sequence = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);
  const paused = useSyncExternalStore(watchPause, readPause, () => false);

  useGSAP(() => {
    if (!scope.current || !panel.current) return;
    const root = scope.current;
    root.dataset.motion = "static";
    if (paused || readPause()) return;
    const pinnedPanel = panel.current;
    const media = gsap.matchMedia();

    media.add({
      always: "all",
      compact: "(max-width: 760px)",
      reduced: "(prefers-reduced-motion: reduce)",
    }, (context) => {
      const select = gsap.utils.selector(root);
      const compact = Boolean(context.conditions?.compact);
      const reduced = Boolean(context.conditions?.reduced);
      if (reduced) return;
      root.dataset.motion = "active";

      const timeline = gsap.timeline({
        defaults: { duration: 0.56, ease: "power2.inOut" },
        onUpdate: function (this: gsap.core.Timeline) {
          const index = Math.min(last, Math.floor(this.time() / processChapterLength));
          if (activeIndex.current === index) return;
          activeIndex.current = index;
          setActive(index);
        },
        scrollTrigger: {
          trigger: root,
          pin: pinnedPanel,
          start: () => "top " + (document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0) + "px",
          end: () => "+=" + Math.max(1850, Math.round(window.innerHeight * (compact ? 3.2 : 3.8))),
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
      });

      processStages.forEach((stage, index) => timeline.addLabel(stage.id, index * processChapterLength));

      assembleProcessFilm(timeline, select, compact, false);

      sequence.current = timeline;
      ScrollTrigger.refresh();

      return () => {
        sequence.current = null;
        activeIndex.current = 0;
        setActive(0);
        root.dataset.motion = "static";
      };
    });

    return () => media.revert();
  }, { scope, dependencies: [paused], revertOnUpdate: true });

  function goToChapter(index: number, offset: number = stagePreviewOffsets[processStages[index].id]) {
    const timeline = sequence.current;
    const trigger = timeline?.scrollTrigger;
    if (!timeline || !trigger) return false;

    const label = processStages[index].id;
    const fraction = (timeline.labels[label] + offset) / timeline.duration();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: trigger.start + fraction * (trigger.end - trigger.start), behavior: reduced ? "instant" : "smooth" });
    return true;
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (goToChapter(index)) event.preventDefault();
  }

  function moveFocus(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = Math.min(index + 1, last); break;
      case "ArrowLeft": next = Math.max(index - 1, 0); break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    controls.current[next]?.focus({ preventScroll: true });
    goToChapter(next);
  }

  return (
    <section ref={scope} className="journey" id="process-film" aria-label="Interactive project walkthrough">
      <div ref={panel} className="journey-panel">
        <div className="shell journey-shell">
          {heading}
          <div className="journey-top">
            <p><ArrowDown size={15} aria-hidden="true" /> <span className="journey-scroll-hint">Scroll or select a stage</span><span className="journey-static-hint">Select a stage to read more</span></p>
            <a href="#process-details">Read the steps</a>
          </div>

          <div className="journey-main">
            <div className="journey-copy" id="journey-current" aria-live="polite" aria-atomic="true">
              {processStages.map((stage, index) => (
                <div key={stage.id} className="journey-chapter" aria-hidden={index !== active}>
                  <p className="journey-counter">{String(index + 1).padStart(2, "0")} / {String(processStages.length).padStart(2, "0")} <span>{stage.label}</span></p>
                  <h2>{stage.title}</h2>
                  <p>{stage.description}</p>
                  <p className="journey-handoff">{stage.handoff}</p>
                </div>
              ))}
              <div className="journey-demo-control">
                <button className="journey-demo-order" type="button" disabled={active !== 2} onClick={() => goToChapter(2, checkoutConfirmationOffset)}>Run sample checkout <span aria-hidden="true">↗</span></button>
              </div>
            </div>
            {children}
          </div>

          <nav aria-label="Process stages" className="journey-nav">
            <div className="film-progress" aria-hidden="true"><div className="film-progress-fill" /></div>
            <ol>
              {processStages.map((stage, index) => (
                <li key={stage.id}>
                  <a
                    ref={(link) => { controls.current[index] = link; }}
                    href={'#process-' + stage.id}
                    aria-current={active === index ? "step" : undefined}
                    onClick={(event) => handleClick(event, index)}
                    onKeyDown={(event) => moveFocus(event, index)}
                  >
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{stage.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
      <details className="shell journey-preferences">
        <summary>Motion settings</summary>
        <p>Pause the animation to read the steps at your own pace.</p>
        <button type="button" className="journey-demo-order" onClick={() => setPaused(!paused)}>{paused ? "Resume walkthrough motion" : "Pause walkthrough motion"}</button>
      </details>
    </section>
  );
}
