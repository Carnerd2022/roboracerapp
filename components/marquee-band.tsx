"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

/** Keeps a value inside [min, max) so the track can loop forever. */
function wrapRange(min: number, max: number, value: number) {
  const span = max - min;
  return min + (((value - min) % span) + span) % span;
}

function Row({
  items,
  baseVelocity,
}: {
  items: string[];
  baseVelocity: number;
}) {
  const baseX = useMotionValue(0);
  const direction = useRef(1);
  const reduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  // Unclamped, so fast scrolling really throws the track along.
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  // Two identical copies sit side by side, so shifting by half the track is
  // exactly one copy — the seam never shows.
  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);

    // Scrolling down drives it one way, scrolling up flips it.
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;
    moveBy += moveBy * Math.abs(factor);

    baseX.set(baseX.get() + moveBy);
  });

  const copy = (key: string) => (
    <div key={key} className="flex shrink-0" aria-hidden={key === "b"}>
      {items.map((item, i) => (
        <span key={`${key}-${i}`} className="flex items-center shrink-0">
          <span className="px-6 lg:px-9 font-display text-2xl lg:text-4xl uppercase tracking-tight text-on-ink-dim whitespace-nowrap">
            {item}
          </span>
          <span className="w-1.5 h-1.5 rotate-45 bg-accent shrink-0" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden">
      <motion.div className="flex w-max" style={{ x }}>
        {copy("a")}
        {copy("b")}
      </motion.div>
    </div>
  );
}

/**
 * Full-bleed statement band. The track drifts on its own and reacts to scroll
 * velocity — faster as you scroll, and it reverses when you scroll back up.
 */
export function MarqueeBand({
  items,
  baseVelocity = 1.6,
}: {
  items: string[];
  baseVelocity?: number;
}) {
  return (
    <section className="section-ink relative border-y border-line-ink py-5 lg:py-7">
      <Row items={items} baseVelocity={baseVelocity} />
    </section>
  );
}
