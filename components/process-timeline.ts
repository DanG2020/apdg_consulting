import gsap from "gsap";

export const processChapterLength = 1.66;
export const checkoutConfirmationOffset = 1.24;
export const stagePreviewOffsets = {
  discover: 1.22,
  design: 1.42,
  build: .55,
  connect: 1.48,
  automate: 1.52,
  support: 1.26,
} as const;
const processFilmDuration = 9.86;

export function assembleProcessFilm(
  timeline: gsap.core.Timeline,
  select: ReturnType<typeof gsap.utils.selector>,
  compact: boolean,
  reduced: boolean,
) {
  const browser = select(".film-surface");
  const skeleton = select(".film-skeleton");
  const wire = select(".film-wire");
  const written = select(".film-written");
  const marks = select(".film-image-placeholder");
  const photos = select(".film-shop-photo, .film-detail-photo");
  const selection = select(".film-selection");
  const bagCount = select(".film-bag-count");
  const checkout = select(".film-checkout-status");
  const order = select(".film-order-ticket");
  const backend = select(".film-backend");
  const systems = select(".film-system");
  const systemStates = select(".film-system-state");
  const routes = compact ? ".film-routes-compact" : ".film-routes-desktop";
  const route = select(routes + " .film-route");
  const signal = select(routes + " .film-order-route");
  const dashboard = select(".film-dashboard");
  const bars = select(".film-chart-column i:not(.film-chart-new)");
  const currentBar = select(".film-chart-new");
  const insight = select(".film-insight");
  const finale = select(".film-finale");
  const closingContent = select(".film-finale h2, .film-ecosystem li, .film-finale .button");
  const ecosystem = select(".film-ecosystem path");

  gsap.set(browser, { scale: reduced ? 1 : .94 });
  gsap.set(wire, { opacity: 0, y: reduced ? 0 : 7 });
  gsap.set(skeleton, { scaleX: 0 });
  gsap.set(written, { autoAlpha: 0, y: reduced ? 0 : 5 });
  gsap.set(photos, { scale: reduced ? 1 : 1.12 });
  gsap.set([selection, bagCount, checkout, order, systems, systemStates, dashboard, insight, finale, closingContent], { autoAlpha: 0 });
  gsap.set(closingContent, { y: reduced ? 0 : 8 });
  gsap.set(checkout, { y: reduced ? 0 : 8 });
  gsap.set(order, { yPercent: reduced ? 0 : 84, scale: reduced ? 1 : .86 });
  gsap.set(route, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(dashboard, { scale: reduced ? 1 : .78, xPercent: reduced ? 0 : 6, yPercent: reduced ? 0 : 6 });
  gsap.set(insight, { y: reduced ? 0 : 7 });
  gsap.set([...bars, ...currentBar], { scaleY: .12 });
  gsap.set(ecosystem, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(select(".film-progress-fill"), { scaleX: 0 });

  return timeline
    .to(select(".film-progress-fill"), { scaleX: 1, duration: processFilmDuration, ease: "none" }, 0)
    .to(browser, { scale: 1, duration: .62 }, "discover+=0.06")
    .to(wire, { opacity: 1, y: 0, stagger: .105, duration: .34 }, "discover+=0.17")
    .to(skeleton, { scaleX: 1, stagger: .08, duration: .34 }, "discover+=0.28")

    .to(select(".film-paper"), { backgroundColor: "#f1ecdd", duration: 1.08 }, "design+=0.05")
    .to(select(".film-shop-hero"), { backgroundColor: "#2e4438", borderColor: "#2e4438", duration: 1.06 }, "design+=0.19")
    .to(select(".film-shop-action"), { backgroundColor: "#f0e7d2", duration: .79 }, "design+=0.34")
    .to(select(".film-product"), { backgroundColor: "#f7f3e8", borderColor: "#d4cebd", stagger: .08, duration: .76 }, "design+=0.43")
    .to(marks, { opacity: 0, duration: .68 }, "design+=0.39")
    .to(photos, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, stagger: .14, duration: .84 }, "design+=0.28")
    .to(skeleton, { scaleX: .6, opacity: 0, stagger: .04, duration: .42 }, "design+=0.41")
    .to(written, { autoAlpha: 1, y: 0, stagger: .075, duration: .49 }, "design+=0.47")

    .to(selection, { autoAlpha: 1, duration: .21 }, "build+=0.04")
    .to(checkout, { autoAlpha: 1, y: 0, duration: .31 }, "build+=0.17")
    .to(bagCount, { autoAlpha: 1, duration: .22 }, "build+=0.59")
    .to(select(".film-status-window > div"), { yPercent: -50, duration: .32 }, "build+=0.57")
    .to(selection, { autoAlpha: 0, duration: .28 }, "build+=0.68")
    .to(checkout, { autoAlpha: 0, y: reduced ? 0 : -7, duration: .28 }, "build+=0.92")
    .to(order, { autoAlpha: 1, scale: 1, duration: .26 }, "build+=0.91")
    .to(bagCount, { autoAlpha: 0, duration: .25 }, "build+=1.14")

    .to(browser, {
      xPercent: compact ? 0 : -22,
      yPercent: compact ? -24 : 0,
      scale: compact ? .61 : .68,
      rotationY: compact || reduced ? 0 : 11,
      rotationX: compact || reduced ? 0 : 4,
      duration: .64,
    }, "connect")
    .to(order, { yPercent: 0, scale: .18, duration: .41 }, "connect+=0.03")
    .to(order, { autoAlpha: 0, duration: .15 }, "connect+=0.39")
    .to(route, { opacity: 1, strokeDashoffset: 0, duration: .59 }, "connect+=0.22")
    .fromTo(systems, { x: reduced || compact ? 0 : 12 }, { autoAlpha: 1, x: 0, stagger: .11, duration: .33 }, "connect+=0.25")
    .to(signal, { opacity: 1, duration: .17 }, "connect+=0.39")
    .to(signal, { strokeDashoffset: -1.025, duration: 1.05, ease: "none" }, "connect+=0.4")
    .to(signal, { opacity: 0, duration: .14 }, "connect+=1.43")
    .to(systemStates, { autoAlpha: 1, stagger: .26, duration: .25 }, "connect+=0.78")

    .to(backend, { autoAlpha: 0, duration: .37, ease: "power2.out" }, "automate")
    .to(browser, {
      autoAlpha: 0, scale: compact ? .5 : .57, yPercent: compact ? -31 : -8, duration: .48, ease: "power2.out",
    }, "automate")
    .to(dashboard, { autoAlpha: 1, xPercent: 0, yPercent: 0, scale: 1, duration: .61, ease: "power2.out" }, "automate+=0.16")
    .to(bars, { scaleY: 1, stagger: .038, duration: .34 }, "automate+=0.41")
    .to(currentBar, { scaleY: .69, duration: .32 }, "automate+=0.53")
    .to(select(".film-metric-values"), { yPercent: -50, stagger: .09, duration: .38 }, "automate+=0.86")
    .to(currentBar, { scaleY: 1, duration: .39 }, "automate+=0.95")
    .to(insight, { autoAlpha: 1, y: 0, duration: .33 }, "automate+=1.22")

    .to(dashboard, { autoAlpha: 0, scale: reduced ? 1 : .6, xPercent: compact || reduced ? 0 : -20, duration: .56, ease: "power2.out" }, "support")
    .to(select(".journey-copy"), { autoAlpha: 0, duration: .32 }, "support")
    .to(finale, { autoAlpha: 1, duration: .39, ease: "power2.out" }, "support+=0.15")
    .to(ecosystem, { strokeDashoffset: 0, duration: .55 }, "support+=0.28")
    .to(closingContent, { autoAlpha: 1, y: 0, stagger: .075, duration: .43, ease: "power2.out" }, "support+=0.44");
}
