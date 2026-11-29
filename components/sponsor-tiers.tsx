"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { tiers as TIERS } from "@/lib/sponsors";

/** Lowest tier on the left, so sliding right raises the commitment. */
const ORDER = [...TIERS].reverse();

export function SponsorTiers() {
  const [index, setIndex] = useState(ORDER.length - 1);
  const active = ORDER[index];
  const progress = index / (ORDER.length - 1);

  return (
    <div className="rounded-2xl bg-ink-raised ring-1 ring-white/10 p-7 lg:p-10">
      {/* Slider */}
      <div className="mb-12">
        <div className="relative h-10">
          {/* track */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-white/10" />
          <motion.div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-accent-bright"
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          />
          {/* stops */}
          {ORDER.map((tier, i) => (
            <span
              key={tier.id}
              style={{ left: `${(i / (ORDER.length - 1)) * 100}%` }}
              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full transition-colors ${
                i <= index ? "bg-accent-bright" : "bg-white/25"
              }`}
            />
          ))}
          {/* thumb */}
          <motion.span
            aria-hidden="true"
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-accent-bright ring-4 ring-accent/25 pointer-events-none"
            animate={{ left: `${progress * 100}%` }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          />
          <input
            type="range"
            min={0}
            max={ORDER.length - 1}
            step={1}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            aria-label="Sponsorship tier"
            aria-valuetext={`${active.name}, ${active.amount}`}
            className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
          />
        </div>

        <div className="flex justify-between mt-4">
          {ORDER.map((tier, i) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`eyebrow transition-colors text-left ${
                i === index
                  ? "text-accent-bright"
                  : "text-on-ink-dim/60 hover:text-on-ink-dim"
              } ${i === 0 ? "" : i === ORDER.length - 1 ? "text-right" : "hidden sm:block"}`}
            >
              {tier.amount}
            </button>
          ))}
        </div>
      </div>

      {/* Detail, crossfading between tiers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <p className="eyebrow text-accent-bright mb-4">{active.amount}</p>
            <h3 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl lg:text-6xl mb-4">
              {active.name}
            </h3>
            <p className="text-on-ink-dim leading-relaxed">{active.blurb}</p>
          </motion.div>
        </AnimatePresence>

        <div className="lg:col-span-7 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.ul
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="space-y-3 mb-9"
            >
              {active.perks.map((perk, i) => (
                <motion.li
                  key={perk}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.04 * i }}
                  className="flex items-start gap-3 border-t border-line-ink pt-3"
                >
                  <Check size={16} className="text-accent-bright shrink-0 mt-1" />
                  <span className="text-on-ink">{perk}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <Link
            href={`/contact?tier=${active.id}`}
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
    </div>
  );
}
