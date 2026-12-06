import { ArrowDownRight, ArrowRight, Blocks, Code2, LifeBuoy, Store } from "lucide-react";
import Link from "next/link";
import { BendpointProject } from "@/components/bendpoint-project";
import { BuildPreview } from "@/components/build-preview";
import { HomeSystem } from "@/components/home-system";
import { ProjectCallout, TextLink } from "@/components/site";
import { TeamPortrait } from "@/components/team-portrait";
import { team } from "@/content/team";

const starts = [
  { title: "Websites & Ecommerce", description: "Give customers a place to find you, get in touch, and buy online.", href: "/pricing#starter", icon: Store },
  { title: "Custom Software", description: "Build a portal, dashboard, or backend around the way your team works.", href: "/pricing#custom", icon: Code2 },
  { title: "Integrations & AI", description: "Connect your apps, automate routine work, and turn data into reports.", href: "/pricing#integration", icon: Blocks },
  { title: "Ongoing Technology Support", description: "Get maintenance, improvements, and technical advice as you grow.", href: "/pricing#support", icon: LifeBuoy },
];

export default function HomePage() {
  return (
    <>
      <section className="studio-hero">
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
          <HomeSystem />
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

        </div>
      </section>

      <section className="home-build-band" aria-labelledby="home-build-heading">
        <div className="shell section home-build-inner">
          <div>
            <h2 id="home-build-heading">See how an idea becomes a business.</h2>
            <p>Follow one retailer from a wireframe to a working checkout and connected backend.</p>
            <Link className="button button-accent" href="/process">Watch Us Build <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <BuildPreview />
        </div>
      </section>

      <section className="shell section selected-work" aria-labelledby="home-examples">
        <div className="section-head"><div><p className="eyebrow">Our work</p><h2 id="home-examples">See what we build.</h2></div><TextLink href="/work">Explore Our Work</TextLink></div>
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

      <section className="shell section team-showcase" aria-labelledby="home-team">
        <div className="team-showcase-head">
          <h2 id="home-team">Meet your team.</h2>
          <div><p>Adam helps scope the work. Daniel and Colbuy design, build, and support it. You know who to come back to when something changes.</p><TextLink href="/about">Get to know APDG</TextLink></div>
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
