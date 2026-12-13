import type { MetadataRoute } from "next";
import { crawlOrigin } from "@/lib/crawl-origin";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await crawlOrigin();
  if (!origin) return [];
  return ["/", "/services", "/pricing", "/about", "/work", "/process", "/demos", "/industries/clinics", "/partners", "/contact"].map((path) => ({ url: origin + path }));
}
