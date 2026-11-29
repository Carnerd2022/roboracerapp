"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { tiers as TIERS } from "@/lib/sponsors";


export function SponsorTiers() {
  const [selected, setSelected] = useState(TIERS[0].id);
  const active = TIERS.find((t) => t.id === selected) ?? TIERS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      <div className="lg:col-span-5 flex flex-col gap-2">
        {TIERS.map((tier) => {
          const isActive = tier.id === selected;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelected(tier.id)}
              aria-pressed={isActive}
              className={`group flex items-baseline justify-between gap-4 rounded-xl px-5 py-4 text-left transition-colors ${
                isActive
                  ? "bg-white/[0.07] ring-1 ring-accent/50"
                  : "ring-1 ring-white/5 hover:bg-white/[0.04]"
              }`}
            >
              <span
                className={`font-display text-xl lg:text-2xl ${
                  isActive ? "text-accent-bright" : "text-on-ink"
                }`}
              >
                {tier.name}
              </span>
              <span className="eyebrow text-on-ink-dim tabular-nums shrink-0">
                {tier.amount}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 rounded-2xl bg-ink-raised ring-1 ring-white/10 p-7 lg:p-9 flex flex-col">
        <p className="eyebrow text-accent-bright mb-4">Selected tier</p>
        <h3 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-3xl lg:text-5xl mb-3">
          {active.name}
        </h3>
        <p className="text-on-ink-dim leading-relaxed mb-7">{active.blurb}</p>

        <ul className="space-y-3 mb-9">
          {active.perks.map((perk) => (
            <li key={perk} className="flex items-start gap-3">
              <Check size={16} className="text-accent-bright shrink-0 mt-1" />
              <span className="text-on-ink">{perk}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="group mt-auto inline-flex w-fit items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-bright text-white font-medium rounded-full transition-colors"
        >
          Back us at {active.name}
          <ArrowRight
            size={16}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </Link>
      </div>
    </div>
  );
}
