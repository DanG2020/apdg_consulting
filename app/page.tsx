import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BendpointProject } from "@/components/bendpoint-project";
import { MarketingClose } from "@/components/marketing";
import { TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { capabilities } from "@/content/capabilities";
import { demoIndustries, industryDemos } from "@/content/demos";
import { team } from "@/content/team";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return <>
    <section className="market-home-hero">
      <Image src="/brand/architecture-blue-hour.webp" alt="" fill preload sizes="100vw" />
      <div className="shell market-home-hero-inner">
        <p className="market-label">Technology consulting for Ontario businesses</p>
        <h1>Better technology for the business you’re building.</h1>
        <p>We build websites and software, connect the tools you use, and help keep them working as your business grows.</p>
        <div className="market-actions">
          <Link className="button button-accent" href="/contact">Start a Project <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="market-hero-link" href="/work">Explore Our Work <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="shell market-section market-split" aria-labelledby="home-capabilities">
      <div>
        <h2 id="home-capabilities">What can we take off your plate?</h2>
        <p className="market-intro">Start with the problem in front of you. The same team can build the solution and help you look after it.</p>
      </div>
      <div className="market-capability-links">
        {capabilities.map(({ id, title, outcome, summary }) => (
          <Link key={id} href={"/services#" + id}>
            <span className="market-capability-name">{title}</span>
            <div><h3>{outcome}</h3><p>{summary}</p></div>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>

    <section className="market-tint" aria-labelledby="home-work">
      <div className="shell market-section market-proof">
        <header className="market-section-head"><h2 id="home-work">See what we build.</h2><TextLink href="/work">Explore Our Work <ArrowRight size={16} aria-hidden="true" /></TextLink></header>
        <BendpointProject compact />
        <div className="market-demo-strip">
          <div><h3>Try an interactive concept.</h3><p>Fictional businesses. Working previews.</p></div>
          {demoIndustries.map((key) => (
            <Link key={key} href={"/demos/" + key} className="text-link">{industryDemos[key].industry} <ArrowUpRight size={15} aria-hidden="true" /></Link>
          ))}
        </div>
      </div>
    </section>

    <section className="shell market-section market-split" aria-labelledby="home-engagement">
      <div>
        <h2 id="home-engagement">Built to stay.</h2>
        <p className="market-intro">Work with us for a single project, or keep the same team for technical care and practical improvements after launch.</p>
        <TextLink href="/pricing">See How We Work Together <ArrowRight size={16} aria-hidden="true" /></TextLink>
      </div>
      <dl className="market-ledger">
        <div><dt>Own It Upfront</dt><dd>Start with a written quote and pay upfront or at agreed milestones.</dd></div>
        <div><dt>Launch With Us</dt><dd>Ask about a smaller initial payment and a written installment schedule for eligible projects.</dd></div>
        <div><dt>Optional ongoing care</dt><dd>Agree on what we’ll check, update, or improve as your needs change.</dd></div>
      </dl>
    </section>

    <section className="market-tint" aria-labelledby="home-team">
      <div className="shell market-section">
        <header className="market-section-head"><div><h2 id="home-team">Meet your team.</h2><p>Adam helps scope your project. Daniel and Colby build and support it.</p></div><TextLink href="/about">Get to Know APDG <ArrowRight size={16} aria-hidden="true" /></TextLink></header>
        <div className="team-preview">
          {team.map((member) => <Link className="team-preview-card" href={"/about#" + member.id} key={member.id}>
            <TeamPortrait member={member} compact />
            <div className="team-preview-caption"><h3>{member.name}</h3><p>{member.title}</p></div>
          </Link>)}
        </div>
      </div>
    </section>

    <MarketingClose>Share the job you’re trying to get done. We’ll talk through where to start and what we can scope.</MarketingClose>
  </>;
}
