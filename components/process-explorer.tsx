"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { assembleProcessFilm } from "@/components/process-timeline";
import { processStages } from "@/content/process";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const last = processStages.length - 1;

export function ProcessExplorer({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const scope = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const controls = useRef<(HTMLAnchorElement | null)[]>([]);
  const activeIndex = useRef(0);
  const sequence = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);
  const [motion, setMotion] = useState<"system" | "on" | "off">("system");

  useGSAP(() => {
    if (motion === "off" || !scope.current || !panel.current) return;
    const root = scope.current;
    const pinnedPanel = panel.current;
    const media = gsap.matchMedia();
    const fitsViewport = "(min-height: 620px)";
    const query = motion === "on" ? fitsViewport : fitsViewport + " and (prefers-reduced-motion: no-preference)";

    media.add(query, () => {
      const select = gsap.utils.selector(root);
      root.dataset.motion = "active";

      const timeline = gsap.timeline({
        defaults: { duration: 0.56, ease: "power2.inOut" },
        onUpdate: function (this: gsap.core.Timeline) {
          const index = Math.min(last, Math.round(this.time()));
          if (activeIndex.current === index) return;
          activeIndex.current = index;
          setActive(index);
        },
        scrollTrigger: {
          trigger: root,
          pin: pinnedPanel,
          start: () => "top " + (document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0) + "px",
          end: () => "+=" + Math.round(window.innerHeight * (window.innerWidth <= 760 ? 2.55 : 3.4)),
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
      });

      processStages.forEach((stage, index) => timeline.addLabel(stage.id, index));

      assembleProcessFilm(timeline, select);

      sequence.current = timeline;
      ScrollTrigger.refresh();

      return () => {
        sequence.current = null;
        activeIndex.current = 0;
        setActive(0);
        delete root.dataset.motion;
      };
    });

    return () => media.revert();
  }, { scope, dependencies: [motion], revertOnUpdate: true });

  function toggleMotion() {
    const trigger = sequence.current?.scrollTrigger;
    if (trigger) window.scrollTo({ top: trigger.start, behavior: "instant" });
    setMotion(trigger ? "off" : "on");
  }

  function goToChapter(index: number) {
    const timeline = sequence.current;
    const trigger = timeline?.scrollTrigger;
    if (!timeline || !trigger) return false;

    const fraction = timeline.labels[processStages[index].id] / timeline.duration();
    window.scrollTo({ top: trigger.start + fraction * (trigger.end - trigger.start), behavior: "instant" });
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
