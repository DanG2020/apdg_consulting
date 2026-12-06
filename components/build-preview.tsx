"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { vintageJacket } from "@/components/project-artwork";

export function BuildPreview() {
  const [progress, setProgress] = useState(55);
  return (
    <div className="build-preview">
      <div className="build-preview-screen" aria-hidden="true" style={{ "--build-preview-cut": progress + "%" } as CSSProperties}>
        <div className="build-preview-toolbar"><span /><span /><span /><strong>Rafter Vintage</strong></div>
        <div className="build-preview-draft"><div><i /><i /><i /></div><div /></div>
        <div className="build-preview-finish">
          <div><span>New collection</span><strong>Good things come around.</strong></div>
          <div className="build-preview-photo"><Image src={vintageJacket.image} alt="" fill sizes="(max-width: 720px) 42vw, 280px" /></div>
        </div>
      </div>
      <label htmlFor="build-preview-slider">Slide from wireframe to storefront</label>
      <input id="build-preview-slider" type="range" min="0" max="100" value={progress} onChange={(event) => setProgress(event.currentTarget.valueAsNumber)} aria-valuetext={progress + "% finished design"} />
      <div className="build-preview-ends" aria-hidden="true"><span>Wireframe</span><span>Finished design</span></div>
    </div>
  );
}
