"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { demoIndustries, industryDemos, type DemoIndustry } from "@/content/demos";
import "./website-previews.css";

const treatments = {
  restaurant: { heading: "Wood-fired neighbourhood dining", action: "Explore the menu" },
  retail: { heading: "Everyday workwear", action: "Shop the collection" },
  clinic: { heading: "Make time for your wellness", action: "Preview a visit" },
} satisfies Record<DemoIndustry, { heading: string; action: string }>;

export function WebsitePreviews() {
  const [active, setActive] = useState<DemoIndustry>("restaurant");
  const headingId = useId();
  const demo = industryDemos[active];
  const treatment = treatments[active];

  return <section className="website-previews" aria-labelledby={headingId}>
    <div className="website-previews-copy">
      <h3 id={headingId}>Try a website concept.</h3>
      <div role="group" aria-label="Choose a website preview" className="website-preview-picker">
        {demoIndustries.map(key => <button type="button" key={key} aria-pressed={active === key} onClick={() => setActive(key)}>
          {key === "retail" ? "Retail" : key === "clinic" ? "Clinic" : "Restaurant"}
        </button>)}
      </div>
      <div aria-live="polite" className="website-preview-caption">
        <p className="website-preview-brand">{demo.brand}</p>
        <p>{demo.description}</p>
        <Link className="text-link" href={"/demos/" + active}>Open the {active} demo <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <Link href="/demos" className="website-preview-all">All industry demos</Link>
    </div>
    <Link className={"website-preview-stage website-preview-" + active} href={"/demos/" + active} aria-label={demo.brand + " website preview"}>
      <div className="website-preview-desktop" aria-hidden="true">
        <div className="website-preview-browser"><i /><i /><i /><span>{demo.brand}</span></div>
        <div className="website-preview-screen">
          <Image src={demo.image} alt="" fill sizes="(max-width: 700px) 84vw, 700px" />
          <div className="website-preview-screen-copy"><strong>{demo.brand}</strong><p>{treatment.heading}</p><span>{treatment.action}</span></div>
        </div>
      </div>
      <div className="website-preview-phone" aria-hidden="true">
        <div className="website-preview-screen">
          <Image src={demo.image} alt="" fill sizes="(max-width: 700px) 19vw, 150px" />
          <div className="website-preview-screen-copy"><strong>{demo.brand}</strong><span>{treatment.action}</span></div>
        </div>
      </div>
    </Link>
  </section>;
}
