export const processStages = [
  {
    id: "discover", label: "Discovery",
    title: "Start with the right problem.",
    description: "Rafter Vintage needs a storefront, a way to take orders, and one inventory record. We scope what the shop needs on day one.",
    handoff: "A written scope, priorities, and a quote.",
  },
  {
    id: "design", label: "Design",
    title: "Give the idea a shape.",
    description: "We map the shopping journey, then fill the same layout with the shop’s colours, typography, and product photography.",
    handoff: "A storefront design and a reviewed customer journey.",
  },
  {
    id: "build", label: "Development",
    title: "Turn a product view into an order.",
    description: "Watch a shopper select the jacket, add it to their bag, and confirm a sample order. No payment is taken.",
    handoff: "A working storefront with its checkout flow tested.",
  },
  {
    id: "connect", label: "Backend",
    title: "Connect what runs behind it.",
    description: "The backend records payment, updates stock, and links the order to a customer record. We test what happens if a connection fails.",
    handoff: "Tested integrations and a deployment plan.",
  },
  {
    id: "automate", label: "AI & analytics",
    title: "Make daily work easier.",
    description: "The sale raises the order count from seven to eight. An optional AI workflow drafts a restock note for staff to review.",
    handoff: "A reporting view and a workflow your team can review.",
  },
  {
    id: "support", label: "Partnership",
    title: "Keep improving after launch.",
    description: "We can monitor key systems, maintain updates, review performance, and plan new integrations as the shop grows.",
    handoff: "A handover guide and a choice of ongoing care plans.",
  },
] as const;
