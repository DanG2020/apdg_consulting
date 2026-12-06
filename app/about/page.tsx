import type { Metadata } from "next";
import { PageIntro, ProjectCallout, TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { team } from "@/content/team";

export const metadata: Metadata = { title: "Our Team", description: "Meet the Ontario team behind our software development, business consulting, and security-conscious engineering." };

export default function AboutPage() {
  return <>
    <PageIntro label="Our team" title="A direct line to the people doing the work.">APDG Consulting brings business development, software engineering, and cybersecurity together in one Ontario-based team. We stay involved as your tools and priorities change.</PageIntro>
    <section className="shell section team-section" aria-label="Team members">
      <div className="team-grid">
        {team.map((member) => <article className="team-card" id={member.id} key={member.id}>
          <TeamPortrait member={member} placeholder />
          <div className="team-copy"><h2>{member.name}</h2><p className="team-role">{member.title}</p><p>{member.bio}</p>
            {member.linkedIn && <a href={member.linkedIn} className="text-link">View {member.name} on LinkedIn</a>}</div>
        </article>)}
      </div>
      <p className="fine-print team-disclosure">Past and current employers are listed as professional background. This consultancy is independent of BMO and CIBC.</p>
    </section>
    <section className="service-band"><div className="shell section industry-section">
      <div><p className="eyebrow">How we work with you</p><h2>Small team. Direct collaboration.</h2></div>
      <div><p>Adam helps define the business goal and keeps your team in the loop. Daniel and Colbuy bring engineering and security expertise to decisions about how to build and support it.</p><p>You’ll know who owns each part of the project and what happens after handover.</p><TextLink href="/process">See how we work</TextLink></div>
    </div></section>
    <ProjectCallout />
  </>;
}
