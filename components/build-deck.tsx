"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Oldest first, so the rail arrives at the current robot. All five frames are
 * pre-graded to one look in public/deck — the sources are a daylight photo,
 * two CG renders and two cut-outs, which read as a mess untreated.
 */
const SHOTS = [
  { src: "/deck/01.webp", label: "Power Play", meta: "2022–23" },
  { src: "/deck/02.webp", label: "Centerstage", meta: "2023–24" },
  { src: "/deck/03.webp", label: "Into the Deep", meta: "2024–25" },
  { src: "/deck/04.webp", label: "DECODE", meta: "2025–26" },
  { src: "/deck/05.webp", label: "Lunala", meta: "BIOBUZZ 2026–27" },
];

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function Card({
  shot,
  index,
  active,
}: {
  shot: (typeof SHOTS)[number];
  index: number;
  active: MotionValue<number>;
}) {
  const offset = useTransform(active, (v) => index - v);

  const x = useTransform(offset, (o) => `${o * 66}%`);
  const z = useTransform(offset, (o) => -Math.abs(o) * 380);
  const rotateY = useTransform(offset, (o) => `${clamp(o, -1.6, 1.6) * -26}deg`);
  const opacity = useTransform(offset, (o) => {
    const a = Math.abs(o);
    return a > 2.7 ? 0 : a <= 1 ? 1 : 1 - (a - 1) / 1.7;
  });
  // Only the centred frame carries its caption.
  const captionOpacity = useTransform(offset, (o) =>
    clamp(1 - Math.abs(o) * 2.4, 0, 1)
  );

  return (
    <motion.figure
      style={{ x, z, rotateY, opacity }}
      className="absolute inset-0 m-auto h-fit w-[min(560px,64vw)] will-change-transform"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink-raised ring-1 ring-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
        <Image
          src={shot.src}
          alt={shot.label}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 64vw, 560px"
        />
        {/* ties the monochrome frames back to the brand */}
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      </div>

      <motion.figcaption
        style={{ opacity: captionOpacity }}
        className="flex items-baseline justify-between gap-4 mt-5"
      >
        <span className="font-display text-xl lg:text-2xl text-on-ink">
          {shot.label}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-on-ink-dim">
          {shot.meta}
        </span>
      </motion.figcaption>
    </motion.figure>
  );
}

export function BuildDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Lead-in and lead-out so the first and last frames hold before moving.
  const raw = useTransform(scrollYProgress, [0.1, 0.9], [0, SHOTS.length - 1], {
    clamp: true,
  });
  const active = useSpring(raw, { damping: 42, stiffness: 240, mass: 0.6 });

  const header = (
    <>
      <p className="eyebrow text-accent-bright mb-6">Archive</p>
      <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-3xl sm:text-5xl lg:text-6xl max-w-3xl">
        Nothing here was
        <span className="block text-on-ink-dim">bought finished.</span>
      </h2>
      <p className="measure text-on-ink-dim leading-relaxed mt-6">
        Five robots, five seasons. Every one of them designed, cut, wired and
        coded by students.
      </p>
    </>
  );

  if (reduceMotion) {
    return (
      <section className="section-ink relative py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {header}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {SHOTS.map((shot) => (
              <figure key={shot.src}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-white/10">
                  <Image src={shot.src} alt={shot.label} fill className="object-cover" sizes="33vw" />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4 mt-4">
                  <span className="font-display text-lg">{shot.label}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-on-ink-dim">
                    {shot.meta}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="section-ink relative h-[460vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 pt-28 lg:pt-32">
          {header}
        </div>

        <div
          className="relative flex-1"
          style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
        >
          {SHOTS.map((shot, i) => (
            <Card key={shot.src} shot={shot} index={i} active={active} />
          ))}

          {/* cinematic falloff at the edges of the rail */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[18vw] bg-gradient-to-r from-ink to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[18vw] bg-gradient-to-l from-ink to-transparent" />
        </div>

        <Counter active={active} count={SHOTS.length} />
      </div>
    </section>
  );
}

function Counter({
  active,
  count,
}: {
  active: MotionValue<number>;
  count: number;
}) {
  const label = useTransform(active, (v) =>
    String(clamp(Math.round(v) + 1, 1, count)).padStart(2, "0")
  );
  const width = useTransform(active, (v) => `${(v / (count - 1)) * 100}%`);

  return (
    <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 pb-10 flex items-center gap-4">
      <motion.span className="eyebrow text-on-ink tabular-nums">{label}</motion.span>
      <span className="relative flex-1 h-px bg-line-ink">
        <motion.span style={{ width }} className="absolute inset-y-0 left-0 bg-accent-bright" />
      </span>
      <span className="eyebrow text-on-ink-dim tabular-nums">
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}
