"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Cards for the deck, furthest-back first — you scroll toward the newest
 * machine. Swap in real build and event photos by editing this list; nothing
 * below depends on what the images are.
 */
const SHOTS = [
  { src: "/power.png", label: "Power Play", meta: "2022–23" },
  { src: "/robots/centerstage.png", label: "Centerstage", meta: "2023–24" },
  { src: "/into.png", label: "Into the Deep", meta: "2024–25" },
  { src: "/decode.png", label: "DECODE", meta: "2025–26" },
  { src: "/lunala-solid-v2.png", label: "Lunala", meta: "BIOBUZZ 2026–27" },
];

/** Distance between cards along Z, in px. */
const GAP = 380;

function Card({
  shot,
  index,
  count,
  progress,
  still,
}: {
  shot: (typeof SHOTS)[number];
  index: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  // 0 means "at the front"; larger means further back; negative is past you.
  const pos = useTransform(progress, (v) => index - v * (count - 1));
  const z = useTransform(pos, (p) => (still ? -index * GAP : -p * GAP));
  // Cards that have passed keep growing and fade out slowly, which is what
  // gives the stack its receding-tunnel depth rather than a single card.
  const opacity = useTransform(
    pos,
    [-1.9, -1.0, -0.2, 0, count - 1, count - 0.1],
    [0, 0.28, 0.75, 1, 0.32, 0]
  );

  return (
    <motion.figure
      style={{ z, opacity }}
      className="absolute inset-0 m-auto h-fit w-[min(620px,78vw)]"
    >
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-line-ink bg-ink-raised">
        <Image
          src={shot.src}
          alt={shot.label}
          fill
          className="object-contain p-6"
          sizes="(max-width: 1024px) 78vw, 620px"
        />
      </div>
      <figcaption className="flex items-baseline justify-between gap-4 mt-4">
        <span className="font-display text-xl text-on-ink">{shot.label}</span>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-on-ink-dim">
          {shot.meta}
        </span>
      </figcaption>
    </motion.figure>
  );
}

/**
 * A pinned section holding a deck of photos receding into perspective. As you
 * scroll the runway, the stack advances toward you one card at a time.
 */
export function BuildDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="section-ink relative h-[420vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 pt-28 lg:pt-32">
          <p className="eyebrow text-accent-bright mb-6">The garage</p>
          <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-3xl sm:text-5xl lg:text-6xl max-w-3xl">
            We cut it, machine it,
            <span className="block text-on-ink-dim">wire it and code it.</span>
          </h2>
        </div>

        <div
          className="relative flex-1"
          style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
        >
          {SHOTS.map((shot, i) => (
            <Card
              key={shot.src}
              shot={shot}
              index={i}
              count={SHOTS.length}
              progress={scrollYProgress}
              still={Boolean(reduceMotion)}
            />
          ))}
        </div>

        <Counter progress={scrollYProgress} count={SHOTS.length} />
      </div>
    </section>
  );
}

function Counter({
  progress,
  count,
}: {
  progress: MotionValue<number>;
  count: number;
}) {
  const current = useTransform(progress, (v) =>
    String(Math.min(count, Math.max(1, Math.round(v * (count - 1)) + 1))).padStart(2, "0")
  );
  return (
    <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 pb-10 flex items-center gap-3">
      <motion.span className="eyebrow text-on-ink tabular-nums">
        {current}
      </motion.span>
      <span className="flex-1 h-px bg-line-ink" />
      <span className="eyebrow text-on-ink-dim tabular-nums">
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}
