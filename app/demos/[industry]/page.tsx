import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DemoExperience } from "@/components/demo-experience";
import { ClinicDemo } from "@/components/clinic-demo";
import { demoIndustries, industryDemos, isDemoIndustry, type DemoIndustry } from "@/content/demos";
import "../demo-shell.css";

type IndustryPageProps = { params: Promise<{ industry: string }> };

const experiences = {
  restaurant: (projectHref) => <DemoExperience industry="restaurant" projectHref={projectHref} />,
  retail: (projectHref) => <DemoExperience industry="retail" projectHref={projectHref} />,
  clinic: (projectHref) => <ClinicDemo projectHref={projectHref} />,
} satisfies Record<DemoIndustry, (projectHref: string) => ReactNode>;

export const dynamicParams = false;

export function generateStaticParams() {
  return demoIndustries.map((industry) => ({ industry }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { industry } = await params;
  if (!isDemoIndustry(industry)) notFound();

  const demo = industryDemos[industry];
  return {
    ...pageMetadata("/demos/" + industry, demo.brand + " – " + demo.industry + " Demo", demo.description, demo.image),
    robots: { index: false, follow: true },
  };
}

export default async function IndustryDemoPage({ params }: IndustryPageProps) {
  const { industry } = await params;
  if (!isDemoIndustry(industry)) notFound();

  const projectHref = `/contact?demo=${industry}`;
  return <div className="industry-demo">
    <aside className="industry-demo-bar" aria-label="APDG concept navigation">
      <div className="industry-demo-bar-inner">
        <Link href="/demos" className="industry-demo-return"><ArrowLeft size={16} aria-hidden="true" /><span>APDG Demos</span></Link>
        <span className="industry-demo-disclosure">Interactive concept</span>
        <Link href={projectHref} className="industry-demo-project" aria-label="Build Something Like This for My Business">
          Build Something Like This<span className="industry-demo-project-extra"> for My Business</span><ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </aside>
    {experiences[industry](projectHref)}
  </div>;
}
