export const publicSiteOrigin = "https://apdgconsulting.ca";

export const company = {
  name: "APDG Consulting",
  logoPath: "/brand/apdg-consulting.webp",
  email: "",
  phone: "",
  serviceArea: "Greater Toronto Area & Ontario",
  supportHours: "Monday to Friday, 9 a.m.–5 p.m. Eastern, excluding Ontario public holidays",
  description: "Websites, ecommerce, custom software, and ongoing technology support for small and midsize businesses in Ontario.",
  social: [] as { label: string; href: string }[],
};

export const navigation = [
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Our Team", href: "/about" },
];

export function siteOrigin() {
  const value = process.env.SITE_URL;
  if (!value) return undefined;

  const url = new URL(value);
  if (url.pathname !== "/" || url.search || url.hash || url.username || url.password || !["http:", "https:"].includes(url.protocol)) {
    throw new Error("SITE_URL must be an HTTP(S) origin without a path or credentials.");
  }
  return url.origin;
}
