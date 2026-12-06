import { Check, MapPin } from "lucide-react";
import Link from "next/link";
import { Action, ProjectCallout, ServiceIcon, TextLink } from "@/components/site";
import { ProjectArt, SystemArt } from "@/components/system-art";
import { TeamPortrait } from "@/components/team-portrait";
import { homeServices } from "@/content/services";
import { annualBillingMonths, formatCad, projects, supportPlans } from "@/content/pricing";
import { team } from "@/content/team";
import { work } from "@/content/work";

const projectPreviews = projects.filter(({ id }) => id === "starter" || id === "integration");
const featuredSupport = supportPlans[1];

const industries = ["Retail & Ecommerce", "Wholesale & Distribution", "Agriculture & Local Producers", "Professional Services", "Service-Based Businesses"];
const steps = [
  ["Discover", "We learn how your business works and where technology could help."],
  ["Design", "We agree on the solution, what it includes, and what it costs."],
  ["Build", "We develop, test, and launch the solution with your team."],
  ["Support", "We show you how it works and can help you look after it as you grow."],
];
export default function HomePage() {
  return <>
    <section className="studio-hero">
      <div className="shell hero">
        <div className="hero-content">
          <p className="eyebrow hero-location"><MapPin size={15} aria-hidden="true" /> Independent technology consulting in Ontario</p>
          <h1>Software that fits <span>your business.</span></h1>
          <p>We build websites, software, and integrations for small businesses, and stay available for the changes that come after launch.</p>
          <div className="hero-actions"><Action>Start a Project</Action><Action href="/services" secondary>Explore Our Services</Action></div>
        </div>
        <SystemArt />
      </div>
    </section>
    <section className="service-band">
      <div className="shell section">
        <div className="capabilities">
          <div className="capabilities-copy"><p className="eyebrow">Services</p><h2>Build, connect, and improve.</h2><p>Start with the part of your business you want to make easier.</p><TextLink href="/services">View all services</TextLink></div>
          <div className="capability-list">
            {homeServices.map((service) => <Link className="capability" href={`/services#${service.id}`} key={service.id}>
              <ServiceIcon icon={service.icon} /><div><h3>{service.title}</h3><p>{service.description}</p></div>
            </Link>)}
          </div>
        </div>
      </div>
    </section>
    <section className="shell section project-preview">
      <ProjectArt variant={work[1].art} />
      <div><p className="eyebrow">Project concept · Retail</p><h2>Bring a local shop online.</h2><p>See how a vintage retailer could connect product discovery on Instagram with a storefront and a stock process that works across three shops.</p><TextLink href="/work">Explore project examples</TextLink></div>
    </section>
    <section className="shell section industry-section">
      <div><p className="eyebrow">Who we help</p><h2>Built for growing businesses.</h2><p>From local producers to established service teams, we tailor the work to how you sell, serve customers, and run your business.</p></div>
      <ul>{industries.map((industry) => <li key={industry}><Check size={16} aria-hidden="true" />{industry}</li>)}</ul>
    </section>
    <section className="approach-band"><div className="shell section">
      <p className="eyebrow">Our approach</p><h2>From first conversation to launch.</h2>
      <ol className="steps-grid">{steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div></section>
    <section className="shell section team-showcase" aria-labelledby="home-team">
      <div className="team-showcase-head">
        <h2 id="home-team">Meet your team.</h2>
        <div><p>From the first call to the next update, you work with the people who know your business and build your technology.</p><TextLink href="/about">Get to know APDG</TextLink></div>
      </div>
      <div className="team-preview">
        {team.map((member) => <Link className="team-preview-card" href={`/about#${member.id}`} key={member.id}>
          <TeamPortrait member={member} compact />
          <div className="team-preview-caption"><h3>{member.name}</h3><p>{member.title}</p></div>
        </Link>)}
      </div>
    </section>
    <section className="service-band"><div className="shell section">
      <div className="section-head"><div><p className="eyebrow">Pricing</p><h2>Help for the work ahead.</h2></div><TextLink href="/pricing">See full pricing</TextLink></div>
      <div className="home-care">
        <div><h3>Keep the team that knows your setup.</h3><p>Get help with ongoing maintenance and small changes from the people who work on your site or software.</p></div>
        <div><p>Care from <strong>{formatCad(supportPlans[0].price)} CAD/month</strong></p><p className="fine-print">{featuredSupport.name} is {formatCad(featuredSupport.price * annualBillingMonths)} CAD when prepaid yearly.</p><TextLink href="/pricing#support">Compare support plans</TextLink></div>
      </div>
      <div className="preview-prices">
        {projectPreviews.map(({ name, price }) => price !== null && <div key={name}><h3>{name}</h3><p>From <strong>{formatCad(price)}</strong> CAD</p></div>)}
      </div>
    </div></section>
    <ProjectCallout />
  </>;
}
