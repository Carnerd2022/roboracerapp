"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const robot = {
  name: "LUNALA",
  season: "BIOBUZZ 2026–27",
  // Measured off the CAD itself rather than quoted from memory.
  specs: [
    { label: "Footprint", value: '15.3" × 23.6"' },
    { label: "Height", value: '16.4"' },
    { label: "Stack", value: "Java / FTC SDK" },
  ],
};

/** Radius of the cursor spotlight that exposes the CAD layer. */
const SPOT = 190;

export function RobotHighlight() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);

  // Written straight to CSS custom properties so moving the cursor doesn't
  // re-render the section on every frame.
  function trackCursor(event: React.MouseEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el || showAll) return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - box.left}px`);
    el.style.setProperty("--my", `${event.clientY - box.top}px`);
    el.style.setProperty("--r", `${SPOT}px`);
  }

  function clearCursor() {
    const el = stageRef.current;
    if (!el || showAll) return;
    el.style.setProperty("--r", "0px");
  }

  return (
    <section className="section-ink relative py-28 lg:py-40 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-end justify-between gap-6 mb-4"
        >
          <p className="eyebrow text-on-ink-dim">Our {robot.season} robot</p>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-pressed={showAll}
            className="eyebrow px-4 py-2 rounded-full border border-line-ink hover:border-on-ink/40 text-on-ink transition-colors"
          >
            {showAll ? "Hide the CAD" : "Show the CAD"}
          </button>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
          className="font-display font-bold tracking-[-0.03em] leading-[0.85] text-[4rem] sm:text-[7rem] lg:text-[10rem] mb-2"
        >
          {robot.name}
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Stage: the shaded render, with the CAD showing through under the cursor */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div
              ref={stageRef}
              onMouseMove={trackCursor}
              onMouseLeave={clearCursor}
              className="relative aspect-[1287/1110] [--mx:50%] [--my:50%] [--r:0px]"
            >
              <Image
                src="/lunala-solid.png"
                alt="Lunala, our BIOBUZZ 2026–27 competition robot"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 transition-[opacity] duration-300"
                style={{
                  opacity: showAll ? 1 : undefined,
                  WebkitMaskImage: showAll
                    ? "none"
                    : "radial-gradient(circle var(--r) at var(--mx) var(--my), #000 0%, #000 62%, transparent 100%)",
                  maskImage: showAll
                    ? "none"
                    : "radial-gradient(circle var(--r) at var(--mx) var(--my), #000 0%, #000 62%, transparent 100%)",
                }}
              >
                <Image
                  src="/lunala-cad.png"
                  alt=""
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </div>

            <p className="eyebrow text-on-ink-dim/70 mt-4 hidden lg:block">
              Move your cursor over Lunala to see the CAD underneath
            </p>
          </motion.div>

          {/* Specs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <p className="text-lg text-on-ink-dim leading-relaxed mb-12">
              Designed, machined, wired and programmed by the students on the
              team. Everything you see here is rendered straight from our own
              Onshape model — no stock art, no stand-ins.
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
