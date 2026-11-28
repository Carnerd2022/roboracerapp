"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const robot = {
  name: "OUR ROBOT",
  season: "DECODE 2025-2026",
  specs: [
    { label: "Dimensions", value: '18" × 18" × 18"' },
    { label: "Drivetrain", value: "Mecanum 4WD" },
    { label: "Stack", value: "Java / FTC SDK" },
  ],
};

export function RobotHighlight() {
  return (
    <section className="section-ink relative py-28 lg:py-40 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-on-ink-dim mb-8"
        >
          Latest build — {robot.season}
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* The robot, with its season ghosted behind it */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-display font-bold text-[22vw] lg:text-[13rem] leading-none tracking-tighter text-on-ink/[0.045]"
            >
              DECODE
            </span>
            <div className="relative aspect-[4/3]">
              <Image
                src="/decode.png"
                alt="Our DECODE competition robot"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
              />
            </div>
          </motion.div>

          {/* Specs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl mb-6">
              {robot.name}
            </h2>

            <p className="text-lg text-on-ink-dim leading-relaxed mb-12">
              Designed, machined, wired and programmed by the students on the
              team. Five subsystems, a turret that tracks through a full 360°,
              and a sub-second transfer.
            </p>

            <dl className="mb-12">
              {robot.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-6 border-t border-line-ink py-4"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.18em] text-on-ink-dim">
                    {spec.label}
                  </dt>
                  <dd className="font-display text-lg text-on-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/robot"
              className="group inline-flex items-center gap-2 text-accent-bright hover:text-on-ink font-medium transition-colors"
            >
              Explore the build
              <ArrowRight
                size={17}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
