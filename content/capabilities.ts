export const capabilities = [
  {
    id: "websites-ecommerce", title: "Websites & Digital Experiences", icon: "store",
    summary: "Give customers a clear way to find you, get in touch, book, or buy.",
    examples: ["Business websites and redesigns", "Online stores and product showcases", "Booking and inquiry journeys", "Custom web experiences"],
    outcome: "A responsive site with clear page titles, crawlable content, and the agreed customer journeys tested before handover. Technical SEO is part of the build.",
    link: { href: "/demos", label: "Try the website demos" },
    inquiry: "Discuss a website",
  },
  {
    id: "support", title: "Managed Digital Presence", icon: "support",
    summary: "Keep a team on hand for the website, updates, and customer journeys you rely on.",
    examples: ["Hosting arrangements and availability checks", "Agreed content and software updates", "Contact and booking-path checks", "Troubleshooting and technical support"],
    outcome: "We agree which systems we’ll look after, what we’ll check, and how we’ll handle issues. Check frequency, response, and routine changes are defined in your plan.",
    link: { href: "/work#managed-care", label: "Try the managed care demo" },
    inquiry: "Discuss managed care",
  },
  {
    id: "analytics-ai", title: "Marketing & Growth", icon: "chart",
    summary: "Use real data to see how customers find you and which improvements are worth making.",
    examples: ["Website analytics and conversion reviews", "Local SEO and Google Business Profile support", "Content and email campaign planning", "Social media and paid ads by separate scope"],
    outcome: "Choose what to measure and what to improve. Ongoing SEO and marketing are separately scoped. Where AI helps summarize verified data, we check the findings before sharing recommendations.",
    link: { href: "/work#analytics", label: "Try the sample reporting view" },
    inquiry: "Discuss growth goals",
  },
  {
    id: "integrations", title: "AI & Business Systems", icon: "workflow",
    summary: "Connect your tools and get repetitive work out of the way.",
    examples: ["Lead capture, routing, and follow-up", "Customer and internal portals", "Business dashboards and custom software", "Scoped administrative AI assistants"],
    outcome: "Start with a defined workflow. We check what your platforms and permissions allow, then test the handoffs and agree where your team stays in control.",
    link: { href: "/work#wholesale", label: "Try the order review demo" },
    inquiry: "Discuss an integration or workflow",
  },
] as const;
