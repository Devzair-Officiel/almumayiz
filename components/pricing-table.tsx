"use client";

import { useState } from "react";

const ZONES = ["europe", "cairo", "quote"] as const;
type Zone = (typeof ZONES)[number];

type Row = { quantity: string; unit: string; total: string; discount: string | null; summary: string; perUnit: string };
type TableZone = { tab: string; head: string; body: string; note: string; rows: Row[]; initial: number };
type QuoteZone = { tab: string; head: string; body: string; cardTitle: string; cardBody: string; cta: string };

export type PricingView = {
  eyebrow: string;
  title: string;
  zonesLabel: string;
  tier: string;
  tierCta: string;
  columns: { quantity: string; unit: string; total: string; discount: string };
  zones: { europe: TableZone; cairo: TableZone; quote: QuoteZone };
};

/** Les trois zones restent dans le HTML : seul l'attribut hidden change. */
export function PricingTable({ view }: { view: PricingView }) {
  const { zones, columns } = view;
  const [zone, setZone] = useState<Zone>("europe");
  const [selected, setSelected] = useState({ europe: zones.europe.initial, cairo: zones.cairo.initial });

  return (
    <div className="page-shell">
      <div className="pricing-zones" role="group" aria-label={view.zonesLabel}>
        {ZONES.map((key) => (
          <button key={key} type="button" aria-pressed={zone === key} onClick={() => setZone(key)}>{zones[key].tab}</button>
        ))}
      </div>
      <div className="pricing-grid">
        <div className="pricing-copy">
          <p className="eyebrow">{view.eyebrow}</p>
          <h2>{view.title}</h2>
          {ZONES.map((key) => (
            <div key={key} hidden={zone !== key}>
              <h3>{zones[key].head}</h3>
              <p>{zones[key].body}</p>
              {key !== "quote" && (
                <div className="pricing-card">
                  <p>{view.tier}</p>
                  <div aria-live="polite">
                    <strong>{zones[key].rows[selected[key]].summary}</strong>
                    <p>{zones[key].rows[selected[key]].perUnit}</p>
                  </div>
                  <a className="button button-primary" href="#contact">{view.tierCta}</a>
                </div>
              )}
            </div>
          ))}
        </div>
        {(["europe", "cairo"] as const).map((key) => (
          <div className="pricing-table" key={key} hidden={zone !== key}>
            <table>
              <caption className="sr-only">{zones[key].head}</caption>
              <thead>
                <tr><th scope="col">{columns.quantity}</th><th scope="col">{columns.unit}</th><th scope="col">{columns.total}</th><th scope="col">{columns.discount}</th></tr>
              </thead>
              <tbody>
                {zones[key].rows.map((row, index) => (
                  <tr key={row.quantity} className={index === selected[key] ? "selected" : undefined}>
                    <th scope="row">
                      <button type="button" aria-pressed={index === selected[key]} onClick={() => setSelected({ ...selected, [key]: index })}>{row.quantity}</button>
                    </th>
                    <td>{row.unit}</td>
                    <td>{row.total}</td>
                    <td>{row.discount ? <bdi dir="ltr">{row.discount}</bdi> : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>{zones[key].note}</p>
          </div>
        ))}
        <div className="pricing-card pricing-quote" hidden={zone !== "quote"}>
          <strong>{zones.quote.cardTitle}</strong>
          <p>{zones.quote.cardBody}</p>
          <a className="button button-primary" href="#contact">{zones.quote.cta}</a>
        </div>
      </div>
    </div>
  );
}
