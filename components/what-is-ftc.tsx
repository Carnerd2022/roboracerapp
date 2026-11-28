"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    label: "Design",
    description:
      "Engineer and build a competition robot from raw stock every season.",
  },
  {
    label: "Program",
    description:
      "Write the autonomous routines and driver controls in Java.",
  },
  {
    label: "Compete",
    description:
      "Face teams across California in two-robot alliance matches.",
  },
  {
    label: "Impact",
    description:
      "Run STEM outreach and mentor the teams coming up behind us.",
  },
];

export function WhatIsFTC() {
  return (
    <section className="section-paper relative py-28 lg:py-40 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow text-accent-deep mb-8">What is FTC</p>

          <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl max-w-4xl mb-10">
            A world championship
            <span className="block text-on-paper-dim">
              run by teenagers.
            </span>
          </h2>

          <p className="measure text-lg lg:text-xl text-on-paper-dim leading-relaxed">
            The FIRST Tech Challenge gives students in grades 7–12 a brand-new
            game every September. You get a pile of aluminium, a Java SDK and
            about three months to turn them into a robot that can outscore
            everyone else&apos;s.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-24"
        >
          {pillars.map((pillar, index) => (
            <div key={pillar.label} className="border-t border-line-paper pt-5">
              <span className="font-mono text-xs text-on-paper-dim">
                0{index + 1}
              </span>
              <h3 className="font-display text-2xl mt-3 mb-2">
                {pillar.label}
              </h3>
              <p className="text-on-paper-dim leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
