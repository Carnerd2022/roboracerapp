"use client";

import { useState } from "react";

/**
 * PLACEHOLDER SPLIT. The total is the figure the team gave; the per-category
 * amounts are an estimate and should be replaced with the real budget before
 * this is shown to sponsors. Edit this array only — everything else derives.
 */
const BUDGET = [
  {
    id: "tools",
    label: "Tools & equipment",
    amount: 11000,
    swatch: "#a855f7",
    note: "Mills, printers, the laser cutter, and the consumables that keep them running.",
  },
  {
    id: "parts",
    label: "Robot parts & materials",
    amount: 6500,
    swatch: "#8b47ef",
    note: "Motors, aluminium, belts, bearings and the stock we machine from.",
  },
  {
    id: "fees",
    label: "Event registration",
    amount: 4000,
    swatch: "#7c3aed",
    note: "League meets, qualifiers and championship entry for the season.",
  },
  {
    id: "travel",
    label: "Travel & food",
    amount: 2500,
    swatch: "#6d28d9",
    note: "Getting the team and the robot to events across California.",
  },
  {
    id: "outreach",
    label: "Outreach programs",
    amount: 2000,
    swatch: "#5b21b6",
    note: "Workshops, demo kits and the teams we mentor through Quantum.",
  },
  {
    id: "media",
    label: "Team apparel & media",
    amount: 1200,
    swatch: "#8a7ba8",
    note: "Pit setup, shirts, and the engineering notebook we submit.",
  },
  {
    id: "spare",
    label: "Contingency",
    amount: 800,
    swatch: "#5c5470",
    note: "Breakages. Something always breaks the week before a meet.",
  },
];

const TOTAL = BUDGET.reduce((sum, b) => sum + b.amount, 0);
const usd = (n: number) => `$${n.toLocaleString()}`;

export function BudgetBreakdown() {
  const [selected, setSelected] = useState(BUDGET[0].id);
  const active = BUDGET.find((b) => b.id === selected) ?? BUDGET[0];

  return (
    <div className="rounded-2xl bg-ink-raised ring-1 ring-white/10 p-6 lg:p-9">
      {/* Proportional bar — each block is its real share of the year. */}
      <div className="flex gap-1 sm:gap-1.5 h-16 sm:h-20 lg:h-24 mb-8 lg:mb-9">
        {BUDGET.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setSelected(b.id)}
            aria-pressed={b.id === selected}
            title={`${b.label} — ${usd(b.amount)}`}
            style={{ flexGrow: b.amount, flexBasis: 0, backgroundColor: b.swatch }}
            className={`min-w-[14px] rounded-md sm:rounded-lg transition-all duration-300 ${
              b.id === selected
                ? "opacity-100 scale-y-110"
                : "opacity-55 hover:opacity-80"
            }`}
          >
            <span className="sr-only">{b.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 self-start">
          {BUDGET.map((b) => (
            <li key={b.id}>
              <button
                type="button"
                onClick={() => setSelected(b.id)}
                aria-pressed={b.id === selected}
                className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-lg text-left transition-colors ${
                  b.id === selected ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className="w-3 h-3 rounded-sm shrink-0"
                  style={{ backgroundColor: b.swatch }}
                />
                <span className="flex-1 text-on-ink">{b.label}</span>
                <span className="font-display text-on-ink tabular-nums">
                  {usd(b.amount)}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-5 rounded-xl bg-ink p-6 lg:p-7 ring-1 ring-white/10">
          <p className="eyebrow text-accent-bright mb-4">Selected</p>
          <h3 className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-2xl lg:text-3xl uppercase mb-3">
            {active.label}
          </h3>
          <p className="font-display text-accent-bright mb-4 tabular-nums">
            {usd(active.amount)} · {Math.round((active.amount / TOTAL) * 100)}% of
            the year
          </p>
          <p className="text-on-ink-dim leading-relaxed">{active.note}</p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-6 rounded-xl bg-white/[0.05] px-6 py-5">
        <span className="eyebrow text-on-ink-dim">Season budget</span>
        <span className="font-display font-bold text-3xl lg:text-5xl text-accent-bright tabular-nums">
          {usd(TOTAL)}
        </span>
      </div>
    </div>
  );
}
