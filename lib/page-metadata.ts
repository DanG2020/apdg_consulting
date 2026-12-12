import type { Metadata } from "next";
import { company } from "@/content/company";

export function pageMetadata(path: string, title: string, description: string, image = "/brand/architecture-blue-hour.webp"): Metadata {
  const socialTitle = `${title} | ${company.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: socialTitle, description, url: path, type: "website", locale: "en_CA", siteName: company.name, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
