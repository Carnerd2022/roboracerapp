"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/** Oldest first — the rail arrives at the current robot. */
const ROBOTS = [
  { slug: "power-play", name: "Power Play", year: "2022–23", note: "Telescoping lift, cone manipulation" },
  { slug: "centerstage", name: "Centerstage", year: "2023–24", note: "Linear slides, pixel stacking" },
  { slug: "into-the-deep", name: "Into the Deep", year: "2024–25", note: "Scoring arm, Think Award" },
  { slug: "decode", name: "DECODE", year: "2025–26", note: "Five subsystems, sub-0.7s cycle" },
  { slug: "lunala", name: "Lunala", year: "2026–27", note: "This season's machine" },
];

function Card({ robot }: { robot: (typeof ROBOTS)[number] }) {
  return (
    <Link
      href={`/robot#${robot.slug}`}
      className="group shrink-0 w-[78vw] sm:w-[52vw] lg:w-[34vw]"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-white/10 bg-ink-raised transition-colors group-hover:ring-accent/50">
        <Image
          src={`/years/${robot.slug}.webp`}
          alt={`${robot.name}, our ${robot.year} robot`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 52vw, 34vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <span className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/20 grid place-items-center text-on-ink opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight size={15} />
        </span>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-line-ink pt-4">
        <h3 className="font-display text-2xl lg:text-3xl text-on-ink group-hover:text-accent-bright transition-colors">
          {robot.name}
        </h3>
        <span className="eyebrow text-on-ink-dim tabular-nums shrink-0">{robot.year}</span>
      </div>
      <p className="text-on-ink-dim mt-2">{robot.note}</p>
    </Link>
  );
}

/**
 * Every robot the team has built, as a rail that tracks sideways while the
 * section is pinned. Each card opens its own entry on the robot page.
 */
export function RobotYears() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0.05, 0.95], ["2%", "-72%"]);
  const x = useSpring(raw, { damping: 40, stiffness: 220, mass: 0.5 });

  const header = (
    <>
      <p className="eyebrow text-accent-bright mb-6">Every season</p>
      <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl">
        Five robots, five games.
      </h2>
    </>
  );

  if (reduceMotion) {
    return (
      <section className="section-ink relative py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {header}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {ROBOTS.map((r) => <Card key={r.slug} robot={r} />)}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="section-ink relative h-[380vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 mb-12">{header}</div>
        <motion.div style={{ x }} className="flex gap-6 lg:gap-10 pl-6 lg:pl-12 will-change-transform">
          {ROBOTS.map((r) => <Card key={r.slug} robot={r} />)}
        </motion.div>
      </div>
    </section>
  );
}
