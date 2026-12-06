import type { Metadata } from "next";
import { PageIntro, ProjectCallout, TextLink } from "@/components/site";
import { ProjectArt } from "@/components/system-art";
import { work } from "@/content/work";

export const metadata: Metadata = { title: "Our Work", description: "Illustrative software and ecommerce projects for local producers, independent retailers, and wholesale businesses." };

export default function WorkPage() {
  return <>
    <PageIntro label="Our work" title="What we could build together.">Explore example projects for commerce, internal workflows, and integrations. These concepts show what a scoped engagement could look like.</PageIntro>
    <section className="shell section work-section" aria-label="Illustrative projects">
      <div className="work-grid">
        {work.map((project) => <article className="work-card" key={project.id}>
          <ProjectArt variant={project.art} />
          <div className="work-copy">
            <p className="eyebrow">Illustrative concept</p><h2>{project.name}</h2>
            <p className="project-category">{project.category}</p><p><strong>{project.summary}</strong></p><p>{project.detail}</p>
            <ul className="tag-list">{project.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            <TextLink href={`/services#${project.service}`}>View Related Service</TextLink>
          </div>
        </article>)}
      </div>
    </section>
    <ProjectCallout />
  </>;
}
