import type { Metadata } from "next";
import { Action, TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { team } from "@/content/team";
import "../premium-editorial.css";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "Our Team", description: "Meet the Ontario team behind our software development, business consulting, and security-conscious engineering." };

export default function AboutPage() {
  return <>
    <section className="editorial-intro">
      <div className="shell editorial-heading">
        <h1>Our Team</h1>
        <p>Meet the Ontario-based team that plans, builds, and supports your project.</p>
      </div>
    </section>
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
    <section className="shell section editorial-team-close">
      <h2>Work directly with the people building your project.</h2>
      <div className="editorial-actions"><Action>Start a Project</Action><TextLink href="/process">See How We Build</TextLink></div>
    </section>
  </>;
}
