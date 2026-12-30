"use client";

import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";

const ZONES = ["europe", "cairo", "quote"] as const;
type Zone = (typeof ZONES)[number];

type Row = { quantity: string; unit: string; total: string; discount: string | null; summary: string; perUnit: string };
type TableZone = { tab: string; name: string; head: string; body: string; note: string; rows: Row[]; initial: number };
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

/** Applique un changement sans que l'élément touché bouge à l'écran, même si la hauteur au-dessus change. */
function keepInPlace(element: HTMLElement, update: () => void) {
  const top = element.getBoundingClientRect().top;
  flushSync(update);
  window.scrollBy({ top: element.getBoundingClientRect().top - top, behavior: "instant" });
}

/** Les trois zones restent dans le HTML : seul l'attribut hidden change. */
export function PricingTable({ view }: { view: PricingView }) {
  const { zones, columns } = view;
  const [zone, setZone] = useState<Zone>("europe");
  const [selected, setSelected] = useState({ europe: zones.europe.initial, cairo: zones.cairo.initial });
  const labelId = useId();
  const zonesRow = useRef<HTMLDivElement>(null);

  function chooseZone(key: Zone, button: HTMLElement) {
    keepInPlace(button, () => setZone(key));
    // Centre le choix actif dans la ligne : seule la ligne défile, jamais la page. Valable aussi en RTL.
    const row = zonesRow.current?.getBoundingClientRect();
    const rect = button.getBoundingClientRect();
    if (row) zonesRow.current?.scrollBy({ left: rect.left + rect.width / 2 - row.left - row.width / 2 });
  }

  return (
    <div className="page-shell">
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
              <caption>{zones[key].name}</caption>
              <thead>
                <tr><th scope="col">{columns.quantity}</th><th scope="col">{columns.unit}</th><th scope="col">{columns.total}</th><th scope="col">{columns.discount}</th></tr>
              </thead>
              <tbody>
                {zones[key].rows.map((row, index) => (
                  // Le clic du bouton (souris ou clavier) remonte jusqu'à la ligne : un seul gestionnaire suffit.
                  <tr
                    key={row.quantity}
                    className={index === selected[key] ? "selected" : undefined}
                    onClick={(event) => keepInPlace(event.currentTarget, () => setSelected({ ...selected, [key]: index }))}
                  >
                    <th scope="row">
                      <button type="button" aria-pressed={index === selected[key]}>{row.quantity}</button>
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
      <p className="pricing-zones-label" id={labelId}>{view.zonesLabel}</p>
      <div className="pricing-zones" role="group" aria-labelledby={labelId} ref={zonesRow}>
        {ZONES.map((key) => (
          <button key={key} type="button" aria-pressed={zone === key} onClick={(event) => chooseZone(key, event.currentTarget)}>{zones[key].tab}</button>
        ))}
      </div>
    </div>
  );
}
