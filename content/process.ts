export const processStages = [
  {
    id: "discover", label: "Discovery",
    title: "Start with a blank page.",
    description: "Rafter Vintage needs an online shop. We sketch the navigation, products, and path to checkout.",
    handoff: "An initial wireframe and project scope.",
  },
  {
    id: "design", label: "Design",
    title: "Give the idea a shape.",
    description: "The shop’s colours, typography, and photography bring the same wireframe to life.",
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
    description: "Follow the order from checkout to payment approval and a one-item drop in stock.",
    handoff: "Tested integrations and a deployment plan.",
  },
  {
    id: "automate", label: "AI & analytics",
    title: "Make daily work easier.",
    description: "The sale takes the shop to eight orders, $588 in sales, and eleven jackets in stock. An AI workflow drafts a restock suggestion for staff to review.",
    handoff: "A reporting view and a workflow your team can review.",
  },
  {
    id: "support", label: "Partnership",
    title: "Keep improving after launch.",
    description: "We can monitor key systems, maintain updates, review performance, and plan new integrations as the shop grows.",
    handoff: "A handover guide and a choice of ongoing care plans.",
  },
] as const;
