export function formatCad(amount: number) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(amount);
}

export const projectHelp = {
  price: 250,
  name: "Small Fix",
  description: "A single fix or targeted improvement to an existing website or setup. We check access and confirm the price before work begins.",
};

export const projects = [
  { id: "starter", name: "Starter Website", price: 795, description: "A clean, professional site that makes it easy to get in touch.", features: ["Up to 3 standard pages and a contact form", "Mobile-friendly layout using an established design system", "One revision round, launch, and handover"], note: "You provide the logo, copy, and photos. Hosting, domain, and extra pages are separate." },
  { id: "business", name: "Business Website", price: 1495, description: "A larger website for a business with more to show.", features: ["Up to 5 standard pages", "Tailored design, analytics, and basic search setup", "Editable content where practical"], note: "Copywriting, advanced forms, and migrations are scoped separately." },
  { id: "store", name: "Ecommerce Starter", price: 1295, description: "A first online store for a business with a small catalogue.", features: ["Theme-based storefront on an established platform", "Setup for up to 10 client-supplied products", "Checkout, one fulfilment method, and handover"], note: "Platform fees, POS or inventory sync, custom themes, and platform-specific social commerce setup are quoted separately." },
  { id: "integration", name: "Integration or Deployment", price: 995, description: "Connect two supported tools or set up one application deployment.", features: ["One workflow or environment with a defined outcome", "Configuration, testing, and a handover guide"], note: "Migrations, complex ERP work, and multi-environment infrastructure require a custom quote." },
  { id: "dashboard", name: "Business Tool or Dashboard", price: 1750, description: "A small internal tool or a report your team can use.", features: ["One workflow or a dashboard using one prepared data source", "Staff feedback, testing, and handover"], note: "Advanced permissions, additional data sources, and custom portals are scoped separately." },
  { id: "custom", name: "Custom Software & Infrastructure", price: null, description: "For deeper backend, frontend, and infrastructure needs.", features: ["Scope and milestones agreed in writing", "Custom applications, APIs, deployments, and integrations"], note: "We agree on a first phase and separate ongoing costs before implementation." },
];

export const annualBillingMonths = 10;

export const supportPlans = [
  {
    id: "website-care", name: "Essential Care", price: 50, allowanceMinutes: 15,
    description: "Routine upkeep for one established website.",
    features: ["Uptime and key-page checks", "One small content edit"],
    response: "Initial reply within 2 business days",
  },
  {
    id: "website-support", name: "Business Care", price: 100, allowanceMinutes: 30,
    description: "Regular changes for a business site or small store.",
    features: ["Form or checkout checks", "Content, layout, and storefront tweaks", "Minor troubleshooting"],
    response: "Initial reply within 2 business days",
  },
  {
    id: "technical-care", name: "Technology Partner", price: 200, allowanceMinutes: 60,
    description: "Scheduled help for one agreed application or setup.",
    features: ["Scheduled application health checks", "Small frontend, backend, and integration changes", "Minor deployment and configuration changes"],
    response: "Initial reply within 1 business day",
  },
] as const;

export const pricingFaqs = [
  { question: "How much will my project cost?", answer: "Starting prices apply to the scopes shown. After a free introductory call, we give you a written quote with the deliverables, timeline, and any third-party costs before work begins." },
  { question: "Do I need a plan after my project?", answer: "Support is optional. We hand over your project and show your team how to use it. You can request a one-off change or choose a monthly or prepaid annual plan." },
  { question: "Can you support something you didn’t build?", answer: "Yes, after a suitability review. We check access, platform condition, and the work you need. Any cleanup or migration needed to get it ready is quoted separately." },
  { question: "What if a request exceeds my allowance?", answer: "We tell you what it will take and agree a separate price before we start. Monthly allowances reset each billing month, including on annual plans." },
  { question: "What does annual billing include?", answer: "You prepay for 12 months at the price of 10 monthly payments. The same monthly scope and allowance apply throughout the year." },
  { question: "How do deposits and handover work?", answer: "Your project proposal sets out the deposit, payment milestones, ownership, and handover. You’ll know what you need to manage day to day and which accounts or licences your team will need." },
];
