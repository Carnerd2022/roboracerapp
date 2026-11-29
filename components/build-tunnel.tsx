"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * PLACEHOLDER CONTENT. Swap these for real build and event photos — drop the
 * files in public/ and edit this list; nothing below cares what they are.
 * Frames alternate sides automatically by index.
 */
const SHOTS = [
  { src: "/deck/01.webp", title: "Drivetrain base", meta: "Chassis / The bench / 2022" },
  { src: "/deck/02.webp", title: "Prototype lift", meta: "Lift / The bench / 2023" },
  { src: "/deck/03.webp", title: "Scoring arm", meta: "Arm / The bench / 2024" },
  { src: "/deck/04.webp", title: "Turret assembly", meta: "Turret / The bench / 2025" },
  { src: "/deck/05.webp", title: "Lunala, assembled", meta: "Full robot / CAD / 2026" },
];

const PERSPECTIVE = 1100;
/** Z distance between consecutive frames. */
const GAP = 620;

function Frame({
  shot,
  index,
  travel,
}: {
  shot: (typeof SHOTS)[number];
  index: number;
  travel: MotionValue<number>;
}) {
  // Negative is far down the tunnel, 0 is the camera plane, positive is past you.
  const z = useTransform(travel, (t) => (t - index) * GAP);
  // Frames pass the camera on alternating sides, so the tunnel never feels centred.
  const side = index % 2 === 0 ? -1 : 1;

  const opacity = useTransform(z, [-3400, -2700, 300, 620], [0, 1, 1, 0]);
  // The photo resolves out of the wireframe outline as it approaches.
  const imageOpacity = useTransform(z, [-1900, -700], [0, 1]);

  return (
    <motion.figure
      style={{
        z,
        opacity,
        x: `${side * 46}%`,
        y: `${side * -5}%`,
      }}
      className="absolute inset-0 m-auto h-fit w-[74vw] lg:w-[38vw] will-change-transform"
    >
      <div className="relative aspect-[4/3] border border-white/15 overflow-hidden">
        <motion.div style={{ opacity: imageOpacity }} className="absolute inset-0">
          <Image
            src={shot.src}
            alt={shot.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 72vw, 32vw"
          />
        </motion.div>
      </div>
    </motion.figure>
  );
}

export function BuildTunnel() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [-1.2, SHOTS.length - 0.3]);
  const travel = useSpring(raw, { damping: 46, stiffness: 260, mass: 0.5 });

  useMotionValueEvent(travel, "change", (v) => {
    const i = Math.max(0, Math.min(SHOTS.length - 1, Math.round(v)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const shot = SHOTS[active];
  // The caption sits opposite whichever side the live frame is passing on.
  const captionLeft = active % 2 !== 0;

  if (reduceMotion) {
    return (
      <section className="section-ink relative py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SHOTS.map((s) => (
            <figure key={s.src}>
              <div className="relative aspect-[4/3] border border-white/15 overflow-hidden">
                <Image src={s.src} alt={s.title} fill className="object-cover" sizes="33vw" />
              </div>
              <figcaption className="mt-3">
                <p className="font-display text-lg">{s.title}</p>
                <p className="eyebrow text-on-ink-dim mt-1">{s.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="section-ink relative h-[520vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* The frames own the 3D context; everything else stays outside it so a
            frame passing the camera can't paint over the caption. */}
        <div
          className="absolute inset-0"
          style={{ perspective: `${PERSPECTIVE}px`, transformStyle: "preserve-3d" }}
        >
          {SHOTS.map((s, i) => (
            <Frame key={s.src} shot={s} index={i} travel={travel} />
          ))}
        </div>

        {/* scrims: nav at the top, caption bed at the bottom */}
        <div className="pointer-events-none absolute z-10 inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="pointer-events-none absolute z-10 inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-ink via-ink/75 to-transparent" />

        {/* index + title, opposite the live frame */}
        <div
          className={`pointer-events-none absolute z-20 bottom-[12%] max-w-[80vw] lg:max-w-[34vw] ${
            captionLeft ? "left-6 lg:left-12 text-left" : "right-6 lg:right-12 text-right"
          }`}
        >
          <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <p className="font-display font-bold leading-none text-[5rem] lg:text-[7rem] text-on-ink/25 tabular-nums">
              {String(active + 1).padStart(2, "0")}
            </p>
            <h3 className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-3xl lg:text-5xl text-on-ink -mt-2">
              {shot.title}
            </h3>
            <p className="eyebrow text-on-ink-dim mt-3">{shot.meta}</p>
          </motion.div>
        </div>

        {/* tunnel depth ticks */}
        <div className="pointer-events-none absolute z-20 right-6 lg:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-2.5">
          {SHOTS.map((s, i) => (
            <span
              key={s.src}
              className={`block h-px transition-all duration-300 ${
                i === active ? "w-6 bg-accent-bright" : "w-2.5 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
