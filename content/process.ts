export const processStages = [
  {
    id: "discover", label: "Discovery",
    title: "Start with the right problem.",
    description: "Rafter Vintage wants to sell online and track inventory in one place. We turn that goal into a first release the shop can manage.",
    handoff: "A written scope, priorities, and a quote.",
  },
  {
    id: "design", label: "Design",
    title: "Give the idea a shape.",
    description: "A browser wireframe takes shape, then the shop’s typography, colours, and photography fill in the same layout.",
    handoff: "A storefront design and a reviewed customer journey.",
  },
  {
    id: "build", label: "Development",
    title: "Turn a product view into an order.",
    description: "A shopper adds the jacket to their bag and checks out. Try the sample purchase to follow that order through the system.",
    handoff: "A working storefront with its checkout flow tested.",
  },
  {
    id: "connect", label: "Backend",
    title: "Connect what runs behind it.",
    description: "The store API records the sample order and payment, then updates the inventory database. We test what happens if a sync fails.",
    handoff: "Tested integrations and a deployment plan.",
  },
  {
    id: "automate", label: "AI & analytics",
    title: "Make daily work easier.",
    description: "The sale updates the order count. An optional AI workflow drafts a restock note for staff to review before acting on it.",
    handoff: "A reporting view and a workflow your team can review.",
  },
  {
    id: "support", label: "Partnership",
    title: "Keep improving after launch.",
    description: "The people who built your system stay available. Together we review issues, plan updates, and decide which improvement is worth doing next.",
    handoff: "A handover guide and a choice of ongoing care plans.",
  },
] as const;
