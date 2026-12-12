import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { MarketingClose, MarketingHero } from "@/components/marketing";
import { TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { team } from "@/content/team";
import "../premium-editorial.css";

export const metadata: Metadata = {
  title: "About APDG",
  description: "Meet the Ontario team that plans, builds, and supports APDG Consulting’s websites and software projects.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <>
    <MarketingHero label="About APDG" title="Work directly with the people building it." dark>
      <p>We’re a small Ontario team. We started APDG to give businesses a single team they can call for websites, software, and help after launch.</p>
    </MarketingHero>
    <section className="shell editorial-team" aria-label="Team members">
      {team.map((member) => (
        <article className="editorial-profile" id={member.id} key={member.id}>
          <TeamPortrait member={member} />
          <div className="editorial-profile-copy">
            <h2>{member.name}</h2>
            <p className="team-role">{member.title}</p>
            <p>{member.bio}</p>
            {member.linkedIn && <a href={member.linkedIn} className="text-link">View {member.name} on LinkedIn</a>}
          </div>
        </article>
      ))}
      <p className="fine-print editorial-disclosure">Employer names describe professional experience. APDG Consulting operates independently of BMO and CIBC.</p>
    </section>
    <section className="shell market-section market-split" aria-labelledby="about-relationship">
      <div><h2 id="about-relationship">How you’ll work with us.</h2><p className="market-intro">Bring us a real business problem. We’ll work out what needs to change and who should own the next step.</p></div>
      <div><p>Adam leads the first conversation and keeps the project moving. Daniel and Colby work through how it should be built and maintained. If you’d like help after launch, we’ll agree on what the same team can look after.</p><TextLink href="/process">See How We Build <ArrowRight size={16} aria-hidden="true" /></TextLink><TextLink href="/partners">Explore Referral Partnerships <ArrowRight size={16} aria-hidden="true" /></TextLink></div>
    </section>
    <MarketingClose>Start by telling Adam what you’re working on. We’ll figure out what to tackle first.</MarketingClose>
  </>;
}
