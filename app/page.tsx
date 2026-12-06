import { ArrowDownRight, ArrowRight, Blocks, LifeBuoy, Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BendpointProject } from "@/components/bendpoint-project";
import { ProjectCallout, TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { formatCad, projects, supportPlans } from "@/content/pricing";
import { team } from "@/content/team";

const starts = [
  { title: "Launch a website or store", description: "Give customers a place to find you, get in touch, or buy online.", href: "/services#websites-ecommerce", icon: Store },
  { title: "Connect your systems", description: "Replace manual data entry with an integration or a tool built around your workflow.", href: "/services#integrations", icon: Blocks },
  { title: "Get ongoing technical help", description: "Get site checks, fixes, and updates from the same team after launch.", href: "/contact?service=support", icon: LifeBuoy },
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
            <p>Websites, connected software, and ongoing technical support for small and midsize businesses.</p>
            <div className="studio-actions">
              <Link className="button button-accent" href="/contact">Discuss a Project <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link className="studio-process-link" href="/process">Explore our process <ArrowDownRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell section selected-work" aria-labelledby="home-examples">
        <div className="section-head"><div><p className="eyebrow">Project examples</p><h2 id="home-examples">See what we build.</h2></div><TextLink href="/work">See all project examples</TextLink></div>
        <BendpointProject compact />
        <div className="work-index">
          <Link href="/work#fashion">
            <div><span>Storefront demo</span><h3>Rafter Vintage</h3></div><ArrowRight aria-hidden="true" size={18} />
          </Link>
          <Link href="/work#wholesale">
            <div><span>Integration demo</span><h3>Wholesale order review</h3></div><ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>

      <section className="studio-services">
        <div className="shell section studio-services-inner">
          <div>
            <p className="eyebrow">Services</p>
            <h2>Start with what you need.</h2>
            <p>Start with a fixed-scope project. Keep a direct line to the team for changes and support when you need it.</p>
            <TextLink href="/pricing">See project and support pricing</TextLink>
          </div>
          <div className="studio-services-list">
            {starts.map(({ title, description, href, icon: Icon }) => (
              <Link href={href} key={title}>
                <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="studio-rates" aria-label="Starting prices in Canadian dollars">
            {projects.filter(({ id }) => id === "starter" || id === "integration").map(({ id, price }) => price !== null && (
              <Link href="/pricing#projects" key={id}><span>{id === "starter" ? "Websites" : "Integrations"}</span><strong>From {formatCad(price)} CAD</strong></Link>
            ))}
            <Link href="/pricing#support"><span>Ongoing care</span><strong>From {formatCad(supportPlans[0].price)} CAD/month</strong></Link>
          </div>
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
