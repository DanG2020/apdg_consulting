export const services = [
  {
    id: "websites-ecommerce", title: "Websites & Ecommerce", icon: "store",
    summary: "Make it easy for customers to find you, trust you, and buy from you.",
    description: "From a professional website to a complete storefront, we set up the pieces your customers use to discover, browse, and buy. We work with established platforms and show your team how to manage day-to-day changes.",
    items: ["Business websites and landing pages", "Shopify stores and storefront customization", "Product catalogues, payments and checkout", "Instagram and Meta shopping setup where eligible", "Mobile optimization and basic technical SEO", "Website redesigns and migrations"],
    example: "A vintage retailer wants to bring three physical stores online. A local farm wants an easier way to sell products and manage orders.",
  },
  {
    id: "custom-software", title: "Custom Business Software", icon: "layers",
    summary: "Get a tool shaped around the way your team actually works.",
    description: "We build scoped business tools when a spreadsheet or existing system leaves a gap. We start with one workflow and connect it to the software you already use where practical.",
    items: ["Internal dashboards and business applications", "Customer and employee portals", "Order management and inventory workflows", "Lightweight customer management systems", "Quoting and approval workflows", "Custom databases and backend services"],
    example: "A team needs one place to review requests, collect approvals, and see who owns the next step.",
  },
  {
    id: "integrations", title: "Integrations & Automation", icon: "workflow",
    summary: "Connect existing systems and reduce the work of moving information by hand.",
    description: "We trace how information moves through your business, then automate the steps that have clear rules. Complex integrations start with an assessment and a custom quote.",
    items: ["API and platform integrations", "Ecommerce and accounting connections", "Data synchronization", "Order-entry and process automation", "AI-assisted document processing", "Automated reporting"],
    example: "A wholesaler receives orders by email and spreadsheet. We can prepare structured orders for staff to review before importing them into their existing system.",
  },
  {
    id: "analytics-ai", title: "Analytics & AI Solutions", icon: "chart",
    summary: "See what’s happening across your business and handle repetitive work faster.",
    description: "We make scattered information easier to act on. Where AI fits, we define the task, test it against real examples, and keep people in control of decisions that matter.",
    items: ["Custom reporting dashboards", "Sales and operational analytics", "Data consolidation", "AI-assisted workflow automation", "Document classification and extraction", "Internal assistants for defined tasks"],
    example: "An operations team wants one weekly report that brings sales and order data together without copying numbers into a spreadsheet.",
  },
  {
    id: "security", title: "Cybersecurity & Technical Consulting", icon: "shield",
    summary: "Get practical help making your software easier to protect and maintain.",
    description: "We help small teams understand their application risks and plan improvements they can maintain. Engagements are tailored to the application and the specific questions you need answered.",
    items: ["Security-conscious application architecture", "Website and application security reviews", "Authentication and access-control improvements", "Basic cloud configuration reviews", "Technical risk and hardening recommendations", "Secure deployment practices"],
    example: "A growing business needs to review who can access its internal tools and where stronger controls would help.",
  },
  {
    id: "support", title: "Ongoing Technology Support", icon: "support",
    summary: "Have a technical partner for maintenance, changes, and the next project.",
    description: "Keep a direct line to the team that knows your setup. After launch, choose monthly or annual care for regular checks, small changes, and help when you need it. Each plan has a clear allowance and response target.",
    items: ["Website maintenance and software updates", "Basic monitoring and troubleshooting", "Minor content and technical changes", "Integration maintenance where scoped", "Analytics and performance reporting", "Technology guidance and scoped improvements"],
    example: "An online store needs someone to handle routine updates and help plan the next integration as it grows.",
  },
] as const;

export const homeServices = [
  { id: "websites-ecommerce", title: "Websites & Ecommerce", icon: "store", description: "Give customers a clear path from finding your business to buying from you." },
  { id: "custom-software", title: "Custom Software & Integrations", icon: "workflow", description: "Connect the tools you already use or build a practical application for the work they leave behind." },
  { id: "analytics-ai", title: "AI Automation & Analytics", icon: "chart", description: "Reduce repetitive work and turn scattered information into reports you can act on." },
  { id: "support", title: "Ongoing Technology Support", icon: "support", description: "Keep your systems maintained and get help with the changes that come after launch." },
] as const;
