export const capabilities = [
  {
    id: "build", title: "Build", outcome: "Make it easier to inquire, book, or buy.",
    summary: "Launch a website, online store, or business application that fits the way you work.",
    scope: "Business websites, ecommerce, appointment journeys, client portals, and custom applications.",
    service: "websites-ecommerce",
  },
  {
    id: "care", title: "Care", outcome: "Keep the tools you depend on working.",
    summary: "Keep a direct line to the people who know your setup for agreed checks, updates, and troubleshooting.",
    scope: "Scoped availability checks, maintenance, technical updates, and checks on key contact or booking paths.",
    service: "support",
  },
  {
    id: "grow", title: "Grow", outcome: "Know what to improve next.",
    summary: "Use available data to see where customers get stuck. Get help improving key pages or how people find you.",
    scope: "Optional analytics, local visibility, website improvements, and separately scoped marketing support. We assess AI-assisted summaries against available data and review the output.",
    service: "analytics-ai",
  },
  {
    id: "automate", title: "Automate", outcome: "Spend less time moving information by hand.",
    summary: "Connect the systems you already use and cut repetitive steps in quoting, follow-up, and reporting.",
    scope: "Lead routing, quote requests, reporting, and workflow integrations. We check what your platforms and permissions support first.",
    service: "integrations",
  },
] as const;
