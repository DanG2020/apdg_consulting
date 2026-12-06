import { Check, FileText, Layers3, PackageCheck } from "lucide-react";

const workflow = [
  { icon: FileText, title: "Receive an order", detail: "Customer purchase order" },
  { icon: Layers3, title: "Match products", detail: "Check against your catalogue" },
  { icon: PackageCheck, title: "Review the draft", detail: "Approve before it enters your system" },
];

export function SystemArt() {
  return (
    <figure className="system-art">
      <div className="workflow-panel">
        <div className="workflow-heading">
          <span className="workflow-heading-icon"><Layers3 size={21} strokeWidth={1.7} aria-hidden="true" /></span>
          <span>Order intake</span>
        </div>
        <ol className="workflow-list">
          {workflow.map(({ icon: Icon, title, detail }, index) => (
            <li key={title}>
              <span className="workflow-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
              <div><strong>{title}</strong><span>{detail}</span></div>
              {index < workflow.length - 1 && <Check className="workflow-check" size={17} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
      <figcaption>Example workflow · Email to order draft</figcaption>
    </figure>
  );
}

export function ProjectArt({ variant }: { variant: "farm" | "fashion" | "orders" }) {
  return <div className={`project-art project-art-${variant}`} aria-hidden="true">
    <div className="mock-window">
      <div className="mock-top"><i /><i /><i /></div>
      <div className="mock-main">
        {variant === "orders" ? <><div className="mock-list"><i /><i /><i /></div><div className="mock-sheet"><PackageCheck size={28} /><i /><i /></div></>
          : <><div className="mock-banner" /><div className="mock-products"><i /><i /><i /></div></>}
      </div>
    </div>
  </div>;
}
