export const typicalWebsiteDelivery = "2–4 weeks";

export const projectDelivery = [
  { id: "discover", title: "Discovery", activity: "We confirm your goals, scope, and requirements.", handoff: "A written proposal and project scope." },
  { id: "design", title: "Design", activity: "We shape the layout and agree on a direction with you.", handoff: "A design preview and time for feedback." },
  { id: "build", title: "Development", activity: "We build the site and connect the tools in scope.", handoff: "A working preview to explore." },
  { id: "test", title: "Quality assurance", activity: "We test key journeys, devices, accessibility, and integrations.", handoff: "A tested site to review and approve." },
  { id: "launch", title: "Launch", activity: "We publish the approved site and verify it after deployment.", handoff: "The live site, access, and handover documentation." },
  { id: "support", title: "Optional ongoing support", activity: "We agree on what to look after and improve.", handoff: "A written care scope if you choose support." },
] as const;
