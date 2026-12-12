import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";

export function MarketingHero({ label, title, children, dark = false }: {
  label: string; title: string; children: ReactNode; dark?: boolean;
}) {
  return <section className={dark ? "market-hero market-hero-dark" : "market-hero"}>
    <div className="shell market-hero-inner">
      <div><p className="market-label">{label}</p><h1>{title}</h1></div>
      <div className="market-hero-context">{children}</div>
    </div>
  </section>;
}

export function MarketingClose({ title = "Tell us what you’re trying to improve.", children, href = "/contact", action = "Start a Project" }: {
  title?: string; children: ReactNode; href?: string; action?: string;
}) {
  return <section className="market-close">
    <div className="shell market-close-inner">
      <div><h2>{title}</h2><p>{children}</p></div>
      <Link href={href} className="button button-accent">{action}<ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  </section>;
}

export function MarketingQuestions({ id, title, questions }: {
  id: string; title: string; questions: readonly { question: string; answer: ReactNode }[];
}) {
  return <section className="shell market-section market-questions" aria-labelledby={id}>
    <h2 id={id}>{title}</h2>
    <div>{questions.map(({ question, answer }) => (
      <details key={question} className="market-question">
        <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
        <div className="market-answer">{answer}</div>
      </details>
    ))}</div>
  </section>;
}
