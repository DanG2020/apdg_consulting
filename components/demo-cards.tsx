import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { demoIndustries, industryDemos } from "@/content/demos";

export function DemoCards() {
  return <div className="market-demo-grid">
    {demoIndustries.map(key => {
      const demo = industryDemos[key];
      return <article key={key}>
        <Link href={"/demos/" + key} className="market-demo-card">
          <div className="market-demo-photo">
            <Image src={demo.image} alt="" fill sizes="(max-width: 660px) 92vw, (max-width: 1000px) 32vw, 380px" />
          </div>
          <div className="market-demo-caption">
            <div><p className="market-label">{demo.industry}</p><h3>{demo.brand}</h3><p>{demo.description}</p></div>
            <ArrowUpRight size={19} aria-hidden="true" />
          </div>
        </Link>
      </article>;
    })}
  </div>;
}
