"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Scissors, ArrowRight, Layers, Package, Ruler } from "lucide-react";
import { LABOR_FEE_USD, formatUsd } from "@/lib/cut-pricing";

const MATERIALS = [
  { icon: Layers, label: "Plywood / MDF" },
  { icon: Package, label: "Aluminum" },
  { icon: Ruler, label: "Acrylic" },
];

/**
 * Home-page promo band for the cut service, aimed at other FIRST teams who
 * don't have shop access. Sits where the Blaze Pizza fundraiser banner was.
 */
export function ServicesBanner() {
  return (
    <section className="relative py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-950/60 via-black to-black"
        >
          <div className="absolute inset-0 carbon-fiber opacity-10" />
          <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />

          <div className="relative flex flex-col md:flex-row items-center gap-8 p-8 lg:p-10">
            {/* Material stack */}
            <div className="shrink-0 w-full sm:w-auto md:w-56 space-y-2">
              {MATERIALS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-black/50 border border-purple-900/60"
                >
                  <Icon size={16} className="text-purple-400 shrink-0" />
                  <span className="font-mono text-xs text-purple-100/80">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Copy + CTA */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40">
                <Scissors size={14} className="text-purple-300" />
                <span className="font-mono text-[10px] tracking-[0.25em] text-purple-300 uppercase">
                  New // For Other Teams
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
                No shop? Send us
                <span className="block text-purple-400">the file.</span>
              </h2>

              <p className="text-purple-100/70 max-w-xl mb-7 mx-auto md:mx-0">
                We cut wood, aluminum and acrylic for other FIRST teams at cost.
                Bring your own stock and it&apos;s just{" "}
                <span className="text-white font-medium">
                  {formatUsd(LABOR_FEE_USD)}
                </span>{" "}
                for machine time and electricity.
              </p>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-md transition-all hover:shadow-xl hover:shadow-purple-600/40"
              >
                Get an estimate
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
