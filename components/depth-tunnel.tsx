"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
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
import { ArrowUpRight } from "lucide-react";

export type TunnelShot = {
  src: string;
  title: string;
  meta: string;
  /** One line of context, shown under the caption. */
  description?: string;
  /** When set, the frame becomes a link. */
  href?: string;
};

const PERSPECTIVE = 1100;
/** Z distance between consecutive frames. */
const GAP = 620;

function Frame({
  shot,
  index,
  travel,
}: {
  shot: TunnelShot;
  index: number;
  travel: MotionValue<number>;
}) {
  // Negative is far down the tunnel, 0 is the camera plane, positive is past you.
  const z = useTransform(travel, (t) => (t - index) * GAP);
  // Frames pass the camera on alternating sides, so it never feels centred.
  const side = index % 2 === 0 ? -1 : 1;

  const opacity = useTransform(z, [-3400, -2700, 300, 620], [0, 1, 1, 0]);
  // The photo resolves out of the wireframe outline as it approaches.
  const imageOpacity = useTransform(z, [-1900, -700], [0, 1]);
  // A frame that has passed the camera is invisible but enormous, and would
  // otherwise swallow every click meant for the frames behind it.
  const pointerEvents = useTransform(opacity, (o) =>
    o > 0.55 ? "auto" : "none"
  );

  const art = (
    <div className="relative aspect-[4/3] border border-white/15 overflow-hidden">
      <motion.div style={{ opacity: imageOpacity }} className="absolute inset-0">
        <Image
          src={shot.src}
          alt={shot.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 74vw, 38vw"
        />
      </motion.div>
      {shot.href && (
        <span className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/25 bg-ink/50 backdrop-blur-sm grid place-items-center text-on-ink opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight size={15} />
        </span>
      )}
    </div>
  );

  return (
    <motion.figure
      style={{ z, opacity, pointerEvents, x: `${side * 46}%`, y: `${side * -5}%` }}
      className="absolute inset-0 m-auto h-fit w-[74vw] lg:w-[38vw] will-change-transform"
    >
      {shot.href ? (
        <Link href={shot.href} className="group block">
          {art}
        </Link>
      ) : (
        art
      )}
    </motion.figure>
  );
}

export function DepthTunnel({
  shots,
  header,
  runway = "h-[520vh]",
}: {
  shots: TunnelShot[];
  header?: ReactNode;
  runway?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0, 1], [-1.2, shots.length - 0.3]);
  const travel = useSpring(raw, { damping: 46, stiffness: 260, mass: 0.5 });

  useMotionValueEvent(travel, "change", (v) => {
    const i = Math.max(0, Math.min(shots.length - 1, Math.round(v)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const shot = shots[active];
  // The caption sits opposite whichever side the live frame is passing on.
  const captionLeft = active % 2 !== 0;

  if (reduceMotion) {
    return (
      <section className="section-ink relative py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {header}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {shots.map((s) => {
              const body = (
                <>
                  <div className="relative aspect-[4/3] border border-white/15 overflow-hidden">
                    <Image src={s.src} alt={s.title} fill className="object-cover" sizes="33vw" />
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-lg">{s.title}</p>
                    <p className="eyebrow text-on-ink-dim mt-1">{s.meta}</p>
                    {s.description && (
                      <p className="text-on-ink-dim text-sm leading-relaxed mt-2">
                        {s.description}
                      </p>
                    )}
                  </div>
                </>
              );
              return s.href ? (
                <Link key={s.src} href={s.href} className="block">{body}</Link>
              ) : (
                <figure key={s.src}>{body}</figure>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className={`section-ink relative ${runway}`}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* The frames own the 3D context; everything else stays outside it so a
            frame passing the camera can't paint over the caption. */}
        <div
          className="absolute inset-0"
          style={{ perspective: `${PERSPECTIVE}px`, transformStyle: "preserve-3d" }}
        >
          {shots.map((s, i) => (
            <Frame key={s.src} shot={s} index={i} travel={travel} />
          ))}
        </div>

        <div className="pointer-events-none absolute z-10 inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="pointer-events-none absolute z-10 inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-ink via-ink/75 to-transparent" />

        {header && (
          <div className="absolute z-20 inset-x-0 top-0 pt-28 lg:pt-32 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">{header}</div>
          </div>
        )}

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
            {shot.description && (
              <p className="text-on-ink-dim leading-relaxed mt-3 max-w-sm lg:ml-auto">
                {shot.description}
              </p>
            )}
          </motion.div>
        </div>

        <div className="pointer-events-none absolute z-20 right-6 lg:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-2.5">
          {shots.map((s, i) => (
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
