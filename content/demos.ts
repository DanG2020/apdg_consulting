export const industryDemos = {
  restaurant: {
    industry: "Restaurant",
    brand: "Juniper & Ash",
    image: "/demos/juniper-room.webp",
    imageAlt: "Warmly lit restaurant with walnut tables and a dark upholstered banquette",
    description: "Browse a seasonal menu, put together a sample order, and walk through a table reservation.",
  },
  retail: {
    industry: "Clothing & Retail",
    brand: "Sable Field",
    image: "/demos/sable-field.webp",
    imageAlt: "Indigo workwear in an understated editorial setting",
    description: "Explore an independent apparel storefront, choose product variants, and try a sample checkout.",
  },
} as const;

export type DemoIndustry = keyof typeof industryDemos;

export function isDemoIndustry(value: unknown): value is DemoIndustry {
  return typeof value === "string" && Object.hasOwn(industryDemos, value);
}

export const demoIndustries = Object.keys(industryDemos).filter(isDemoIndustry);
