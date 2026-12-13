import type { MetadataRoute } from "next";
import { crawlOrigin } from "@/lib/crawl-origin";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const origin = await crawlOrigin();
  return origin
    ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: origin + "/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
