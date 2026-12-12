import { ArrowDownRight, ArrowRight, ChartNoAxesColumn, Layers3, ShieldCheck, Workflow } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BendpointProject } from "@/components/bendpoint-project";
import { ProjectCallout, TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { team } from "@/content/team";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const capabilities = [
  { title: "Build", description: "Launch a website, online store, or custom tool that works with your existing systems.", href: "/pricing#projects", icon: Layers3 },
  { title: "Care", description: "Keep your website and systems reliable with agreed checks, maintenance, and help when issues come up.", href: "/pricing#support", icon: ShieldCheck },
  { title: "Grow", description: "Use analytics to see where customers get stuck and choose practical improvements. Add marketing help when you need it.", href: "/pricing#improvement", icon: ChartNoAxesColumn },
  { title: "Automate", description: "Connect the tools you use and take repetitive admin work off your team’s plate.", href: "/pricing#integration", icon: Workflow },
];

export default function HomePage() {
  return (
    <>
      <section className="studio-hero">
        <Image className="studio-hero-image" src="/brand/architecture-blue-hour.webp" alt="" fill preload sizes="100vw" />
        <div className="shell studio-hero-inner">
          <div className="studio-hero-copy">
            <p className="eyebrow">APDG Consulting · Ontario</p>
            <h1>Built for your business.<br /><span>Built to stay.</span></h1>
            <p>Websites, custom software, and connected systems for small and midsize businesses in Ontario.</p>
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
            <h2 id="home-capabilities">A team you can keep working with.</h2>
            <p>Start with a project that solves a real problem. Keep the same team after launch for optional care, a better customer experience, and changes that give your team time back.</p>
            <TextLink href="/pricing">See how we work together</TextLink>
          </div>
          <div className="studio-services-list">
            {capabilities.map(({ title, description, href, icon: Icon }) => (
              <Link href={href} key={title}>
                <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-build-band" aria-labelledby="home-build-heading">
        <div className="shell section home-build-inner">
          <div>
            <h2 id="home-build-heading">See how we build.</h2>
            <p>Follow one project from the first sketch through launch, integrations, and ongoing support.</p>
          </div>
          <Link className="button button-accent" href="/process">Watch Us Build <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="shell section selected-work" aria-labelledby="home-examples">
        <div className="section-head"><div><p className="eyebrow">Our work</p><h2 id="home-examples">See what we build.</h2></div><TextLink href="/work">Explore Our Work</TextLink></div>
        <BendpointProject compact />
        <div className="home-industries-note">
          <div>
            <h3>See how this works across industries</h3>
            <p>From trades and professional services to retail, ecommerce, restaurants, wellness, and wholesale distribution.</p>
          </div>
          <TextLink href="/demos">Explore Industry Demos <ArrowRight size={16} aria-hidden="true" /></TextLink>
        </div>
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
