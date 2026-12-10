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
  clinic: {
    industry: "Naturopathic Clinic",
    brand: "Alderline Clinic",
    image: "/demos/alderline-clinic.webp",
    imageAlt: "A sunlit consultation room with oak chairs and sage upholstery",
    description: "Compare visit types, choose a sample time, and preview an appointment at a fictional clinic.",
  },
} as const;

export type DemoIndustry = keyof typeof industryDemos;

export function isDemoIndustry(value: unknown): value is DemoIndustry {
  return typeof value === "string" && Object.hasOwn(industryDemos, value);
}

export const demoIndustries = Object.keys(industryDemos).filter(isDemoIndustry);
