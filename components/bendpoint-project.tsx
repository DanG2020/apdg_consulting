import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TextLink } from "@/components/site";
import { bendpointProject } from "@/content/work";

export function BendpointProject({ compact = false }: { compact?: boolean }) {
  const Title = compact ? "h3" : "h2";

  return (
    <article className={"bendpoint-project" + (compact ? "" : " bendpoint-feature")} id={compact ? undefined : "bendpoint"}>
      <div className="bendpoint-copy">
        <p className="eyebrow">Client project · Professional services</p>
        <Title>{bendpointProject.name}</Title>
        <p>{bendpointProject.description}</p>
        {compact ? (
          <TextLink href="/work#bendpoint">See the BendPoint project</TextLink>
        ) : (
          <>
            <p>{bendpointProject.detail}</p>
            <a className="button button-outline" href={bendpointProject.url}>Visit BendPoint Advisory <ArrowUpRight size={16} aria-hidden="true" /></a>
          </>
        )}
      </div>
      {compact ? <div className="bendpoint-image">
        <Image src={bendpointProject.image} alt="BendPoint’s founder in a Toronto courtyard" fill sizes="(max-width: 720px) 94vw, (max-width: 1240px) 50vw, 595px" />
      </div> : <figure className="bendpoint-device-pair">
        <Image className="bendpoint-desktop" src="/work/bendpoint-desktop.webp" alt="Desktop BendPoint website with the curved navigation and leadership headline" width={1280} height={889} sizes="(max-width: 720px) 84vw, 660px" />
        <Image className="bendpoint-mobile" src="/work/bendpoint-mobile.webp" alt="BendPoint website on a phone" width={390} height={844} sizes="(max-width: 720px) 20vw, 150px" />
        <figcaption>Published BendPoint website on desktop and mobile</figcaption>
      </figure>}
    </article>
  );
}
