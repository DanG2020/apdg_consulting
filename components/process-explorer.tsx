"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { assembleProcessFilm, processChapterLength } from "@/components/process-timeline";
import { processStages } from "@/content/process";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const last = processStages.length - 1;
const motionKey = "apdg-process-motion";
type MotionPreference = "system" | "on" | "off";
let memoryPreference: MotionPreference = "system";

function readMotion(): MotionPreference {
  try {
    const stored = localStorage.getItem(motionKey);
    if (stored === "on" || stored === "off") return stored;
  } catch { /* Use the current tab if storage is unavailable. */ }
  return memoryPreference;
}

function subscribeMotion(notify: () => void) {
  window.addEventListener(motionKey, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(motionKey, notify);
    window.removeEventListener("storage", notify);
  };
}

function saveMotion(preference: MotionPreference) {
  memoryPreference = preference;
  try { localStorage.setItem(motionKey, preference); } catch { /* The preference still applies in this tab. */ }
  window.dispatchEvent(new Event(motionKey));
}

export function ProcessExplorer({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const scope = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const controls = useRef<(HTMLAnchorElement | null)[]>([]);
  const activeIndex = useRef(0);
  const sequence = useRef<gsap.core.Timeline | null>(null);
  const resume = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const motion = useSyncExternalStore(subscribeMotion, readMotion, () => "system" as const);

  useGSAP(() => {
    if (!scope.current || !panel.current) return;
    const root = scope.current;
    root.dataset.motion = "static";
    if (motion === "off" || readMotion() === "off") return;
    const pinnedPanel = panel.current;
    const media = gsap.matchMedia();
    const allowed = motion === "on" ? "all" : "(prefers-reduced-motion: no-preference)";

    media.add({ tall: "(min-height: 620px)", short: "(max-height: 619px)" }, (context) => {
      if (!matchMedia(allowed).matches) return;
      const select = gsap.utils.selector(root);
      const pin = Boolean(context.conditions?.tall);
      root.dataset.motion = "active";

      const timeline = gsap.timeline({
        defaults: { duration: 0.56, ease: "power2.inOut" },
        onUpdate: function (this: gsap.core.Timeline) {
          const index = Math.min(last, Math.max(0, Math.floor((this.time() + .23) / processChapterLength)));
          if (activeIndex.current === index) return;
          activeIndex.current = index;
          setActive(index);
        },
        scrollTrigger: {
          trigger: root,
          pin: pin ? pinnedPanel : false,
          start: () => "top " + (document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0) + "px",
          end: () => pin ? "+=" + Math.round(window.innerHeight * (window.innerWidth <= 760 ? 2.9 : 3.65)) : "bottom top",
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
      });

      processStages.forEach((stage, index) => timeline.addLabel(stage.id, index * processChapterLength));

      assembleProcessFilm(timeline, select);

      sequence.current = timeline;
      ScrollTrigger.refresh();
      const trigger = timeline.scrollTrigger;
      if (trigger && resume.current !== null) {
        const progress = resume.current;
        resume.current = null;
        window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: "instant" });
        ScrollTrigger.update();
      }

      return () => {
        sequence.current = null;
        activeIndex.current = 0;
        setActive(0);
        root.dataset.motion = "static";
      };
    });

    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const refresh = () => gsap.matchMediaRefresh();
    preference.addEventListener("change", refresh);

    return () => {
      preference.removeEventListener("change", refresh);
      media.revert();
    };
  }, { scope, dependencies: [motion], revertOnUpdate: true });

  function toggleMotion() {
    const trigger = sequence.current?.scrollTrigger;
    if (trigger) {
      resume.current = trigger.progress;
      window.scrollTo({ top: trigger.start, behavior: "instant" });
    }
    saveMotion(trigger ? "off" : "on");
  }

  function goToChapter(index: number, offset = 0) {
    const timeline = sequence.current;
    const trigger = timeline?.scrollTrigger;
    if (!timeline || !trigger) return false;

    const fraction = (timeline.labels[processStages[index].id] + offset) / timeline.duration();
    window.scrollTo({ top: trigger.start + fraction * (trigger.end - trigger.start), behavior: "smooth" });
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
            <div>
              <button className="journey-toggle" type="button" onClick={toggleMotion}><span className="journey-static-hint">Enable animation</span><span className="journey-scroll-hint">Turn off animation</span></button>
              <a href="#process-details">Read the steps</a>
            </div>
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
                <button className="journey-demo-order" type="button" disabled={active !== 2} onClick={() => goToChapter(3, .52)}>Run sample checkout <span aria-hidden="true">↗</span></button>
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
    </section>
  );
}
