import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { demoIndustries, industryDemos } from "@/content/demos";
import "./demo-directory.css";

export const metadata: Metadata = {
  title: "Interactive Industry Demos",
  alternates: { canonical: "/demos" },
  description: "Explore interactive restaurant, clothing store, and clinic website concepts by APDG Consulting.",
};

export default function DemosPage() {
  return <>
    <section className="demo-directory-hero">
      <div className="shell demo-directory-intro">
        <h1>See what’s possible.</h1>
        <div>
          <p>Explore interactive website concepts built around the way different businesses operate.</p>
          <p className="demo-directory-note">All businesses, bookings, and purchases shown are fictional.</p>
        </div>
      </div>
    </section>
    <section className="shell demo-directory-collection" aria-label="Industry concepts">
      {demoIndustries.map((key, index) => {
        const demo = industryDemos[key];
        return <article key={key} className="demo-directory-item">
          <Link href={`/demos/${key}`} className="demo-directory-tile" aria-labelledby={`demo-${key}-title`}>
            <div className="demo-directory-image">
              <Image src={demo.image} alt={demo.imageAlt} fill
                sizes="(max-width: 720px) 94vw, (max-width: 900px) 46vw, (max-width: 1270px) 30vw, 380px"
                preload={index === 0} />
            </div>
            <div className="demo-directory-tile-copy">
              <div>
                <p className="demo-directory-industry">{demo.industry}</p>
                <h2 id={`demo-${key}-title`}>{demo.brand}</h2>
                <p>{demo.description}</p>
              </div>
              <span className="demo-directory-arrow" aria-hidden="true"><ArrowRight size={22} strokeWidth={1.6} /></span>
            </div>
          </Link>
        </article>;
      })}
    </section>
    <section className="shell demo-directory-close" aria-labelledby="demo-directory-next">
      <div><h2 id="demo-directory-next">Have a business in mind?</h2>
        <p>Tell us what your customers should be able to do online. We’ll help you scope a first version.</p></div>
      <div className="demo-directory-actions">
        <Link className="button button-dark" href="/contact?service=websites-ecommerce">Discuss a Website</Link>
        <Link className="text-link" href="/partners">Explore Referrals <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </section>
  </>;
}
