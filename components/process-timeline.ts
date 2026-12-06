import gsap from "gsap";

export const processFilmDuration = 5.4;

export function assembleProcessFilm(timeline: gsap.core.Timeline, select: ReturnType<typeof gsap.utils.selector>) {
  const surface = select(".film-surface");
  const brief = select(".film-brief");
  const store = select(".film-store");
  const nav = select(".film-shop-nav");
  const banner = select(".film-shop-banner");
  const product = select(".film-shop-product");
  const draft = select(".film-draft");
  const draftLines = select(".film-draft i");
  const guides = select(".film-draft-path");
  const photo = select(".film-shop-photo");
  const shopText = select(".film-store-text");
  const stock = select(".film-stock");
  const connections = select(".film-module");
  const traces = select<SVGPathElement>(".film-trace");
  const [apiTrace, dataTrace, aiTrace, careTrace] = traces;
  const signals = select<SVGPathElement>(".film-signal");
  const [apiSignal, dataSignal, aiSignal] = signals;
  const runtime = select(".film-api, .film-data");
  const ai = select(".film-ai");
  const care = select(".film-care");
  const progress = select(".film-progress-fill");

  gsap.set(surface, { scale: 0.64, rotationX: 7, yPercent: 4 });
  gsap.set(brief, { autoAlpha: 1 });
  gsap.set(store, { autoAlpha: 0, scale: 0.87 });
  gsap.set(nav, { yPercent: -45 });
  gsap.set(banner, { scale: 0.93 });
  gsap.set(product, { yPercent: 46 });
  gsap.set([nav, product], { backgroundColor: "#192941" });
  gsap.set(banner, { backgroundColor: "#1a2e49" });
  gsap.set(shopText, { autoAlpha: 0 });
  gsap.set(stock, { autoAlpha: 0, yPercent: 18 });
  gsap.set(photo, { clipPath: "inset(0% 100% 0% 0%)", scale: 1.13 });
  gsap.set(draftLines, { scaleX: 0 });
  gsap.set([...guides, ...traces], { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(connections, { autoAlpha: 0, xPercent: 11 });
  gsap.set(progress, { scaleX: 0 });

  return timeline
    .to(progress, { scaleX: 1, duration: processFilmDuration, ease: "none" }, 0)
    // The window itself survives every chapter. Its shared regions become the live storefront.
    .to(surface, { scale: 1, rotationX: 0, yPercent: 0, duration: .69 }, "discover+=0.12")
    .to(brief, { yPercent: -24, autoAlpha: 0, duration: .43 }, "discover+=0.14")
    .to(store, { scale: 1, autoAlpha: 1, duration: .49 }, "discover+=0.18")
    .to(nav, { yPercent: 0, duration: .42 }, "discover+=0.25")
    .to(banner, { scale: 1, duration: .47 }, "discover+=0.28")
    .to(product, { yPercent: 0, duration: .42 }, "discover+=0.32")
    .to(draftLines, { scaleX: 1, stagger: .04, duration: .28 }, "discover+=0.32")
    .to(guides, { strokeDashoffset: 0, stagger: .08, duration: .38 }, "discover+=0.36")

    .to([nav, product], { backgroundColor: "#f2ebdc", duration: .57 }, "design+=0.12")
    .to(banner, { backgroundColor: "#304638", duration: .61 }, "design+=0.17")
    .to(photo, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: .68 }, "design+=0.18")
    .to(draft, { opacity: 0, duration: .52 }, "design+=0.25")
    .to(guides, { opacity: 0, duration: .48 }, "design+=0.3")
    .to(shopText, { autoAlpha: 1, stagger: .09, duration: .43 }, "design+=0.31")

    .to(surface, { xPercent: -23, yPercent: 2, scale: .77, rotationY: 8, duration: .64 }, "build+=0.15")
    .to([apiTrace, dataTrace], { strokeDashoffset: 0, opacity: 1, stagger: .1, duration: .44 }, "build+=0.29")
    .to(runtime, { autoAlpha: 1, xPercent: 0, stagger: .1, duration: .39 }, "build+=0.31")
    .to(apiSignal, { strokeDashoffset: -1, opacity: 1, duration: .49, ease: "none" }, "build+=0.49")
    .to(dataSignal, { strokeDashoffset: -1, opacity: 1, duration: .53, ease: "none" }, "build+=0.59")
    .to([apiSignal, dataSignal], { opacity: 0, duration: .12 }, "connect+=0.13")
    .to(stock, { autoAlpha: 1, yPercent: 0, duration: .37 }, "build+=0.61")

    .to(aiTrace, { strokeDashoffset: 0, opacity: 1, duration: .49 }, "connect+=0.23")
    .to(ai, { autoAlpha: 1, xPercent: 0, duration: .39 }, "connect+=0.32")
    .to(aiSignal, { strokeDashoffset: -1, opacity: 1, duration: .61, ease: "none" }, "connect+=0.45")
    .to(aiSignal, { opacity: 0, duration: .12 }, "automate+=0.07")

    .to(careTrace, { strokeDashoffset: 0, opacity: 1, duration: .51 }, "automate+=0.22")
    .to(care, { autoAlpha: 1, xPercent: 0, duration: .4 }, "automate+=0.33")
    .to(surface, { rotationY: 0, scale: .79, duration: .61 }, "automate+=0.26");
}
