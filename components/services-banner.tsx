"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LABOR_FEE_USD, MATERIALS, formatUsd } from "@/lib/cut-pricing";

/**
 * Home-page band for the cut service, aimed at other FIRST teams who don't
 * have shop access. Sits where the Blaze Pizza fundraiser banner was.
 */
export function ServicesBanner() {
  return (
    <section className="section-ink relative border-t border-line-ink py-24 lg:py-32 px-6 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end"
      >
        <div className="lg:col-span-7">
          <p className="eyebrow text-accent-bright mb-8">
            For other teams
          </p>
          <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl mb-6">
            No shop? Send us the file.
          </h2>
          <p className="text-lg text-on-ink-dim leading-relaxed max-w-xl">
            We cut {MATERIALS.map((m) => m.name.toLowerCase()).join(", ")} for
            other FIRST teams at cost. Bring your own stock and it&apos;s just{" "}
            <span className="text-on-ink">{formatUsd(LABOR_FEE_USD)}</span> for
            machine time and electricity.
          </p>
        </div>

        <div className="lg:col-span-5 lg:text-right">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-bright text-white font-medium rounded-full transition-colors"
          >
            Get an estimate
            <ArrowRight
              size={17}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
