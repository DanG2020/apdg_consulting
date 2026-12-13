"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const filters = [
  { id: "all", label: "All demos", anchors: [] },
  { id: "websites", label: "Websites & Ecommerce", anchors: ["#website-demos", "#fashion"] },
  { id: "automation", label: "Automation & Integrations", anchors: ["#wholesale"] },
  { id: "intelligence", label: "Business Intelligence", anchors: ["#analytics"] },
  { id: "care", label: "Managed Digital Services", anchors: ["#managed-care"] },
] as const;

type Category = (typeof filters)[number]["id"];
type DemoCategory = Exclude<Category, "all">;
const filterEvent = "apdg-portfolio-filter";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  window.addEventListener(filterEvent, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(filterEvent, onChange);
  };
}

function readCategory(): Category {
  const url = new URL(window.location.href);
  const category = filters.find(({ id }) => id === url.searchParams.get("category"))?.id ?? "all";
  const anchorCategory = filters.find(({ anchors }) => anchors.some(anchor => anchor === url.hash));
  return !anchorCategory || anchorCategory.id === category ? category : "all";
}

function selectCategory(category: Category) {
  const url = new URL(window.location.href);
  if (category === "all") url.searchParams.delete("category");
  else url.searchParams.set("category", category);
  url.hash = "";
  if (url.href !== window.location.href) window.history.pushState(null, "", url);
  window.dispatchEvent(new Event(filterEvent));
}

export function PortfolioFilters({ demos }: { demos: Record<DemoCategory, ReactNode> }) {
  const active = useSyncExternalStore(subscribe, readCategory, () => "all" as const);
  const selected = filters.find(({ id }) => id === active);

  return <div className="work-filter-gallery">
    <div className="work-filter-controls" role="group" aria-label="Filter demos by category">
      {filters.map(({ id, label }) => <button key={id} type="button" aria-pressed={active === id} aria-controls="work-filter-results" onClick={() => selectCategory(id)}>
        {label}
      </button>)}
    </div>
    <p className="sr-only" role="status">{active === "all" ? "Showing all demos." : "Showing " + selected?.label + " demos."}</p>
    <div className="work-filter-results" id="work-filter-results">
      {filters.map(({ id }) => id === "all" ? null : (
        <div className="work-filter-group" key={id} hidden={active !== "all" && active !== id}>{demos[id]}</div>
      ))}
    </div>
  </div>;
}
