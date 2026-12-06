export const processStages = [
  {
    id: "discover", label: "Discovery",
    title: "Start with the right problem.",
    description: "We learn how your business works and decide what the first release should do. In this example, a vintage shop wants to sell online without running two inventories.",
    handoff: "A written scope, priorities, and a quote.",
  },
  {
    id: "design", label: "Wireframe",
    title: "Give the idea a shape.",
    description: "We sketch the customer journey and test the layout on mobile and desktop. For the shop, that means an easy path from browsing to checkout.",
    handoff: "Wireframes for the pages and actions that matter most.",
  },
  {
    id: "build", label: "Website",
    title: "Build the real experience.",
    description: "The wireframe becomes a storefront with real imagery, product details, and a checkout path. We test the finished experience on the devices your customers use.",
    handoff: "A working website ready for review.",
  },
  {
    id: "connect", label: "Backend",
    title: "Connect what runs behind it.",
    description: "We connect checkout, orders, and inventory through APIs and a database. We agree where records live, how data moves, and what happens when a sync fails.",
    handoff: "Tested integrations and a deployment plan.",
  },
  {
    id: "automate", label: "AI & analytics",
    title: "Make daily work easier.",
    description: "Reports make sales and stock visible. Optional AI can draft product descriptions for staff to approve before publishing.",
    handoff: "A reporting view and a workflow your team can review.",
  },
  {
    id: "support", label: "Ongoing support",
    title: "Keep improving after launch.",
    description: "The people who built your system stay available. Together we review issues, plan updates, and decide which improvement is worth doing next.",
    handoff: "A handover guide and a choice of ongoing care plans.",
  },
] as const;
