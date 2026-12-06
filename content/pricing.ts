export function formatCad(amount: number) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(amount);
}

export const projectHelp = {
  price: 250,
  name: "Small fixes",
  description: "One fix or targeted improvement to an existing website or setup. We check access and confirm the price before work begins.",
};

export const projects = [
  {
    id: "starter", name: "Starter website", price: 795,
    description: "A professional site that makes it easy to get in touch.",
    features: ["Up to 3 standard pages and a contact form", "Mobile-friendly layout using an established design system", "One revision round, launch, and handover"],
    note: "You provide the logo, copy, and photos. Hosting, domain registration, and extra pages are separate.",
  },
  {
    id: "business", name: "Business website", price: 1495,
    description: "A larger site with more room to explain what you offer.",
    features: ["Up to 5 standard pages", "Tailored design, analytics, and basic search setup", "Editable content where practical"],
    note: "We quote copywriting, advanced forms, migrations, and higher customization separately.",
  },
  {
    id: "store", name: "Online store", price: 2495,
    description: "A first online storefront for a small catalogue.",
    features: ["Theme-based storefront on an established platform", "Setup for up to 10 products using the information and images you supply", "Checkout, one fulfilment method, and handover"],
    note: "Platform subscriptions and payment-processing fees are separate. We quote migrations, custom themes, inventory and point-of-sale connections, and social commerce setup separately.",
  },
  {
    id: "integration", name: "Simple integration or automation", price: 995,
    description: "Connect two supported tools for one workflow, or set up one application deployment.",
    features: ["One workflow or environment with a defined outcome", "Configuration, testing, and a handover guide"],
    note: "We quote migrations, complex integrations, and multi-environment infrastructure separately. Software and hosting fees are separate.",
  },
  {
    id: "dashboard", name: "Business tool or dashboard", price: 2500,
    description: "A small internal tool or a report your team can use.",
    features: ["One workflow or a dashboard using one prepared data source", "Staff feedback, testing, and handover"],
    note: "We quote advanced permissions, additional data sources, and custom portals separately.",
  },
  {
    id: "custom", name: "Custom software and infrastructure", price: null,
    description: "Software designed around a specific business need.",
    features: ["Scope and milestones agreed in writing", "Custom applications, portals, APIs, backend systems, deployments, and integrations"],
    note: "We agree on the first phase and any ongoing costs before implementation.",
  },
] as const;

export const supportPlans = [
  {
    id: "website-care", name: "Essential Care", price: 79, startsAt: false, allowanceMinutes: 15,
    description: "Keep an established website looked after.",
    features: ["Uptime and key-page checks", "One small content edit"],
    scope: "Covers one established website and one small update using content you supply, within the monthly allowance.",
    response: "Initial reply within 2 business days",
  },
  {
    id: "website-support", name: "Business Care", price: 149, startsAt: false, allowanceMinutes: 30,
    description: "Get help with the small changes that keep your site or store useful.",
    features: ["Contact form or checkout checks", "Small content, layout, or storefront improvements", "Help with minor issues"],
    scope: "Covers one agreed website or small online store. We schedule improvements within the monthly allowance.",
    response: "Initial reply within 2 business days",
  },
  {
    id: "technical-care", name: "Technology Partner", price: 349, startsAt: true, allowanceMinutes: 120,
    description: "Work with the same technical team as your business systems evolve.",
    features: ["Scheduled health checks", "Help maintaining integrations", "Planned improvements to your setup"],
    scope: "Covers one reviewed application or agreed setup. We scope small software, integration, configuration, and deployment changes in writing.",
    response: "Initial reply within 1 business day",
  },
] as const;

export const pricingFaqs = [
  {
    question: "What will my project actually cost?",
    answer: "The starting price covers the scope shown. After a free introductory call, we give you a written quote with deliverables, timing, payment milestones, and any separate costs before work begins.",
  },
  {
    question: "Are hosting and software fees included?",
    answer: "We list hosting, domains, software subscriptions, and payment-processing fees separately in your quote where they apply.",
  },
  {
    question: "Do I need monthly support?",
    answer: "Support is optional. You can manage the project with your own team, ask for a one-off change, or choose ongoing care after launch.",
  },
  {
    question: "What happens after launch?",
    answer: "We walk your team through the handover and explain how to manage day-to-day updates. Your proposal sets out ownership and the accounts or licences you’ll need.",
  },
];
