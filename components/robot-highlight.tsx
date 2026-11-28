"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Boxes } from "lucide-react";

const robot = {
  name: "LUNALA",
  season: "BIOBUZZ 2026–27",
};

/** Radius of the cursor spotlight that exposes the CAD layer. */
const SPOT = 210;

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
    if (el && !showAll) el.style.setProperty("--r", "0px");
  }

  const mask =
    "radial-gradient(circle var(--r) at var(--mx) var(--my), #000 0%, #000 68%, transparent 100%)";

  return (
    <section className="section-ink relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-on-ink-dim"
        >
          Our {robot.season} robot
        </motion.p>
      </div>

      {/* Stage: outlined wordmark behind, robot over the top of it. */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9 }}
        className="relative mt-6 lg:mt-2"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 font-display font-bold leading-none tracking-[-0.03em] whitespace-nowrap text-[26vw] text-transparent"
          style={{ WebkitTextStroke: "2px rgba(168,85,247,0.5)" }}
        >
          {robot.name}
        </span>

        {/* Soft pool of light so the robot lifts off the ground colour */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(124,58,237,0.20) 0%, transparent 65%)",
          }}
        />

        <div
          ref={stageRef}
          onMouseMove={trackCursor}
          onMouseLeave={clearCursor}
          className="relative z-10 mx-auto w-[min(880px,78vw)] aspect-[1587/1378] [--mx:50%] [--my:50%] [--r:0px]"
        >
          <Image
            src="/lunala-solid.png"
            alt="Lunala, our BIOBUZZ 2026–27 competition robot"
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 78vw, 880px"
            priority
          />

          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              WebkitMaskImage: showAll ? "none" : mask,
              maskImage: showAll ? "none" : mask,
            }}
          >
            <Image
              src="/lunala-cad.png"
              alt=""
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 78vw, 880px"
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-7xl mx-auto px-6 lg:px-12 mt-10 lg:mt-4 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
      >
        <div className="max-w-md">
          <p className="text-lg text-on-ink-dim leading-relaxed mb-5">
            Designed, machined, wired and programmed by the students on the
            team. Every surface here is rendered from our own CAD — no stock
            art, no stand-ins.
          </p>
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
        </div>

        <div className="lg:text-right">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-pressed={showAll}
            className="eyebrow inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-line-ink hover:border-on-ink/40 text-on-ink transition-colors"
          >
            <Boxes size={15} className="text-accent-bright" />
            {showAll ? "Hide the CAD" : "Show the CAD"}
          </button>
          <p className="text-sm text-on-ink-dim/70 mt-3 hidden lg:block">
            Move your cursor over Lunala to
            <br />
            see the CAD underneath.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
