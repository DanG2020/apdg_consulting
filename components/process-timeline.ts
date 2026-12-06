import gsap from "gsap";

export const processChapterLength = 1.26;
const processFilmDuration = 6.75;

export function assembleProcessFilm(timeline: gsap.core.Timeline, select: ReturnType<typeof gsap.utils.selector>) {
  const browser = select(".film-surface");
  const brief = select(".film-brief");
  const store = select(".film-store");
  const nav = select(".film-shop-nav");
  const feature = select(".film-shop-banner");
  const product = select(".film-shop-product");
  const draft = select(".film-draft");
  const draftLines = select(".film-draft i");
  const guides = select(".film-draft-path");
  const photo = select(".film-shop-photo");
  const text = select(".film-store-text");
  const checkout = select(".film-checkout");
  const orderAction = select(".film-order-action > div");
  const bag = select(".film-bag-count");
  const stock = select(".film-stock");
  const connections = select(".film-module");
  const traces = select<SVGPathElement>(".film-trace");
  const [apiTrace, paymentTrace, inventoryTrace, reportTrace, careTrace] = traces;
  const [apiSignal, paymentSignal, inventorySignal, reportSignal] = select<SVGPathElement>(".film-signal");
  const orderCount = select(".film-order-count > div");

  gsap.set(browser, { scale: .78, rotationX: 7, yPercent: 2 });
  gsap.set(brief, { autoAlpha: 1 });
  gsap.set(store, { autoAlpha: 0, scale: .91 });
  gsap.set(nav, { yPercent: -40 });
  gsap.set(product, { yPercent: 46 });
  gsap.set(feature, { scale: .94, backgroundColor: "#172942" });
  gsap.set([nav, product], { backgroundColor: "#17273c" });
  gsap.set([text, checkout, bag, stock, connections], { autoAlpha: 0 });
  gsap.set(checkout, { xPercent: 58, yPercent: 8 });
  gsap.set(photo, { clipPath: "inset(0% 100% 0% 0%)", scale: 1.15 });
  gsap.set(draftLines, { scaleX: 0 });
  gsap.set([...guides, ...traces], { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(select(".film-progress-fill"), { scaleX: 0 });

  return timeline
    .to(select(".film-progress-fill"), { scaleX: 1, duration: processFilmDuration, ease: "none" }, 0)
    .from(select(".film-brief-scope"), { y: 7, autoAlpha: 0, duration: .32 }, "discover+=0.06")
    .to(browser, { scale: 1, rotationX: 0, yPercent: 0, duration: .66 }, "discover+=0.3")
    .to(brief, { yPercent: -21, autoAlpha: 0, duration: .36 }, "discover+=0.35")
    .to(store, { scale: 1, autoAlpha: 1, duration: .58 }, "discover+=0.43")
    .to(nav, { yPercent: 0, duration: .38 }, "discover+=0.51")
    .to(product, { yPercent: 0, duration: .4 }, "discover+=0.59")
    .to(feature, { scale: 1, duration: .52 }, "discover+=0.52")
    .to(draftLines, { scaleX: 1, stagger: .037, duration: .33 }, "discover+=0.63")
    .to(guides, { strokeDashoffset: 0, stagger: .08, duration: .38 }, "discover+=0.7")

    .to([nav, product], { backgroundColor: "#f2ebdc", duration: .68 }, "design+=0.14")
    .to(feature, { backgroundColor: "#304638", duration: .67 }, "design+=0.20")
    .to(photo, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: .69 }, "design+=0.26")
    .to(draft, { opacity: 0, duration: .4 }, "design+=0.39")
    .to(guides, { opacity: 0, duration: .49 }, "design+=0.42")
    .to(text, { autoAlpha: 1, stagger: .08, duration: .44 }, "design+=0.42")

    .to(bag, { autoAlpha: 1, duration: .19 }, "build-=0.10")
    .to(checkout, { xPercent: 0, yPercent: 0, autoAlpha: 1, duration: .49 }, "build-=0.1")
    .to(orderAction, { yPercent: -50, duration: .41 }, "build+=0.55")
    .to(browser, { xPercent: -24, yPercent: 3, scale: .79, rotationY: 11, duration: .64 }, "build+=0.93")
    .to(checkout, { xPercent: 22, autoAlpha: 0, duration: .42 }, "build+=1.12")

    .to([apiTrace, paymentTrace, inventoryTrace], { strokeDashoffset: 0, opacity: 1, stagger: .12, duration: .4 }, "connect+=0.02")
    .fromTo(select(".film-api, .film-payment, .film-data"), { xPercent: 11 }, { autoAlpha: 1, xPercent: 0, stagger: .13, duration: .34 }, "connect+=0.22")
    .to([apiSignal, paymentSignal, inventorySignal], { strokeDashoffset: -1, opacity: 1, stagger: .14, duration: .46, ease: "none" }, "connect+=0.32")
    .to([apiSignal, paymentSignal, inventorySignal], { opacity: 0, duration: .1 }, "connect+=1.08")
    .to(stock, { autoAlpha: 1, duration: .27 }, "connect+=0.76")

    .to(reportTrace, { strokeDashoffset: 0, opacity: 1, duration: .44 }, "automate+=0.02")
    .fromTo(select(".film-ai"), { xPercent: 11 }, { autoAlpha: 1, xPercent: 0, duration: .38 }, "automate+=0.18")
    .to(reportSignal, { strokeDashoffset: -1, opacity: 1, duration: .58, ease: "none" }, "automate+=0.3")
    .to(reportSignal, { opacity: 0, duration: .12 }, "automate+=0.89")
    .to(orderCount, { yPercent: -50, duration: .36 }, "automate+=0.63")

    .to(careTrace, { strokeDashoffset: 0, opacity: 1, duration: .49 }, "support-=0.48")
    .fromTo(select(".film-care"), { xPercent: 11 }, { autoAlpha: 1, xPercent: 0, duration: .37 }, "support-=0.36")
    .to(browser, { rotationY: 0, scale: .81, duration: .6 }, "support-=0.46");
}
