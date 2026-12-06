"use client";

import { useState } from "react";

const weeks = {
  current: { orders: [15, 18, 13, 22], open: 7 },
  previous: { orders: [10, 14, 15, 12], open: 12 },
};

export function AnalyticsDemo() {
  const [range, setRange] = useState<keyof typeof weeks>("current");
  const data = weeks[range];

  return <section className="analytics-demo" aria-label="Sample operations report">
    <div>
      <h3>Order activity</h3>
      <select aria-label="Reporting period" value={range} onChange={(event) => setRange(event.target.value === "previous" ? "previous" : "current")}>
        <option value="current">This month</option>
        <option value="previous">Previous month</option>
      </select>
    </div>
    <div className="analytics-kpis" aria-live="polite">
      <div><span>Orders received</span><strong>{data.orders.reduce((total, orders) => total + orders, 0)}</strong></div>
      <div><span>Awaiting review</span><strong>{data.open}</strong></div>
    </div>
    <ol className="analytics-chart" aria-label="Orders per week">
      {data.orders.map((orders, index) => (
        <li key={index}><strong>{orders}</strong><div aria-hidden="true"><i style={{ height: (orders / 25) * 100 + "%" }} /></div><span>Week {index + 1}</span></li>
      ))}
    </ol>
    <p className="fine-print">Fictional sample data</p>
  </section>;
}
