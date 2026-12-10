"use client";

import { useRef, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { navigation } from "@/content/company";

export function SiteNavigation() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const current = (href: string) => path === href ? "page" : undefined;

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  function handleMenuKeys(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !menu.current?.open) return;
    closeMenu();
    trigger.current?.focus();
  }

  return <>
    <nav className="desktop-nav" aria-label="Main navigation">
      {navigation.map(({ href, label }) => <Link key={href} href={href} className="site-nav-link" aria-current={current(href)}><span>{label}</span></Link>)}
    </nav>
    <Link href="/contact" className="button button-dark header-cta" aria-current={current("/contact")}>Start a Project</Link>
    <details className="mobile-nav" ref={menu} onKeyDown={handleMenuKeys}>
      <summary aria-label="Navigation menu" ref={trigger}><span /><span /></summary>
      <nav aria-label="Mobile navigation">
        {navigation.map(({ href, label }) => <Link key={href} href={href} className="site-nav-link" aria-current={current(href)} onClick={closeMenu}><span>{label}</span></Link>)}
        <Link href="/contact" className="button button-dark" aria-current={current("/contact")} onClick={closeMenu}>Start a Project</Link>
      </nav>
    </details>
  </>;
}
