import type { MetadataRoute } from "next";
import { siteOrigin } from "@/content/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  return ["/", "/services", "/pricing", "/about", "/work", "/process", "/demos", "/industries/clinics", "/partners", "/contact"].map((path) => ({ url: origin + path }));
}
