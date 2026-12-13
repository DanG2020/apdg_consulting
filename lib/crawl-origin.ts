import { headers } from "next/headers";
import { publicSiteOrigin, siteOrigin } from "@/content/company";

export async function crawlOrigin() {
  if (process.env.VERCEL_ENV === "preview") return undefined;
  const requestHeaders = await headers();
  if (requestHeaders.get("host")?.toLowerCase() === new URL(publicSiteOrigin).host) return publicSiteOrigin;
  const configuredOrigin = siteOrigin();
  return requestHeaders.get("host")?.toLowerCase() === (configuredOrigin && new URL(configuredOrigin).host)
    ? configuredOrigin
    : undefined;
}
