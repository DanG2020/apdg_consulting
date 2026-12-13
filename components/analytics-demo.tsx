"use client";

import { useState } from "react";

const weeks = {
  current: { orders: [15, 18, 13, 22], open: 7 },
  previous: { orders: [10, 14, 15, 12], open: 12 },
};

export function AnalyticsDemo() {
  const [range, setRange] = useState<keyof typeof weeks>("current");
  const [week, setWeek] = useState<number | null>(null);
  const data = weeks[range];
  const received = data.orders.reduce((total, orders) => total + orders, 0);

  return <section className="analytics-demo" aria-label="Sample operations report">
    <div>
      <div><p className="fine-print">Fictional sample data</p><h3>Order activity</h3></div>
      <select aria-label="Reporting period" value={range} onChange={(event) => { setRange(event.target.value === "previous" ? "previous" : "current"); setWeek(null); }}>
        <option value="current">This month</option>
        <option value="previous">Previous month</option>
      </select>
    </div>
    <div className="analytics-kpis" aria-live="polite">
      <div><span>Orders received</span><strong>{received}</strong></div>
      <div><span>Awaiting review</span><strong>{data.open}</strong></div>
    </div>
    <ol className="analytics-chart" aria-label="Orders per week" role="list">
      {data.orders.map((orders, index) => (
        <li key={index}><button type="button" aria-pressed={index === week} onClick={() => setWeek(index)}>
          <strong>{orders}</strong><span className="analytics-bar" aria-hidden="true"><i style={{ height: (orders / 25) * 100 + "%" }} /></span><span>Week {index + 1}</span>
        </button></li>
      ))}
    </ol>
    <p className="analytics-readout" aria-live="polite">{week === null ? "Select a week to see its share of orders." : "Week " + (week + 1) + " represents " + Math.round(data.orders[week] / received * 100) + "% of orders in this period."}</p>
  </section>;
}
