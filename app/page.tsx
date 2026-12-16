import { Activity, ArrowDownRight, ArrowRight, BarChart3, Store, Workflow } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import Image from "next/image";
import Link from "next/link";
import { BendpointProject } from "@/components/bendpoint-project";
import { ProjectCallout, TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { WebsitePreviews } from "@/components/website-previews";
import { capabilities } from "@/content/capabilities";
import { team } from "@/content/team";
import { company } from "@/content/company";
import { assessmentHref } from "@/content/inquiry";
import { introductoryPricingNote, websitePricing } from "@/content/pricing";
import { formatCad } from "@/lib/cad";

const homeTitle = "Websites, Software & Ongoing Support";
const homeMetadata = pageMetadata("/", homeTitle, "APDG Consulting builds websites, online stores, and custom software for Ontario businesses, with optional website support, search marketing, and automation.");

export const metadata = { ...homeMetadata, title: { absolute: homeTitle + " | " + company.name } };

const capabilityIcons = { store: Store, support: Activity, chart: BarChart3, workflow: Workflow };

export default function HomePage() {
  return (
    <>
      <section className="studio-hero">
        <Image className="studio-hero-image" src="/brand/architecture-blue-hour.webp" alt="" fill preload sizes="100vw" />
        <div className="shell studio-hero-inner">
          <div className="studio-hero-copy">
            <p className="eyebrow">APDG Consulting · Ontario</p>
            <h1>Websites and software.<br /> <span>Built to stay.</span></h1>
            <p>We help small and midsize businesses sell online, get found in search, and automate everyday work. The same team can support you after launch.</p>
            <div className="studio-actions">
              <Link className="button button-accent" href="/contact">Start a Project <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link className="studio-process-link" href="/process">Watch Us Build <ArrowDownRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="studio-services" aria-labelledby="home-capabilities">
        <div className="shell section studio-services-inner">
          <div>
            <h2 id="home-capabilities">What we do.</h2>
            <p>Build a website or online store, improve the site you have, or connect the tools your team uses every day.</p>
            <div className="studio-commercial-links">
              <p>Business websites from <strong>{formatCad(websitePricing.build)} CAD</strong>. {introductoryPricingNote}</p>
              <TextLink href="/pricing">Compare website pricing</TextLink>
              <TextLink href={assessmentHref}>Request a complimentary digital assessment</TextLink>
            </div>
          </div>
          <div className="studio-services-list">
            {capabilities.map(({ id, title, summary, icon }) => {
              const Icon = capabilityIcons[icon];
              return <Link href={"/services#" + id} key={id}>
                <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                <div><h3>{title}</h3><p>{summary}</p></div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>;
            })}
          </div>
        </div>
      </section>

      <section className="home-build-band" aria-labelledby="home-build-heading">
        <div className="shell section home-build-inner">
          <div>
            <h2 id="home-build-heading">Designed beautifully. Engineered properly.</h2>
            <p>We test the actions your customers rely on, build for speed and accessibility, and document what your team owns and maintains.</p>
          </div>
          <Link className="button button-accent" href="/process">Watch Us Build <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="shell section selected-work" aria-labelledby="home-examples">
        <div className="section-head"><div><p className="eyebrow">Our work</p><h2 id="home-examples">See what we build.</h2></div><TextLink href="/work">Explore Our Work</TextLink></div>
        <BendpointProject compact />
        <WebsitePreviews />
      </section>

      <section className="shell section team-showcase" aria-labelledby="home-team">
        <div className="team-showcase-head">
          <h2 id="home-team">Meet your team.</h2>
          <div><p>Adam helps scope the work. Daniel and Colby design, build, and support it. You know who to come back to when something changes.</p><TextLink href="/about">Get to know APDG</TextLink></div>
        </div>
        <div className="team-preview">
          {team.map((member) => <Link className="team-preview-card" href={'/about#' + member.id} key={member.id}>
            <TeamPortrait member={member} compact />
            <div className="team-preview-caption"><h3>{member.name}</h3><p>{member.title}</p></div>
          </Link>)}
        </div>
      </section>
      <ProjectCallout />
    </>
  );
}
