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
  useVelocity,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SpeedStreaks } from "@/components/speed-streaks";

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

/** How far down the tunnel a frame first fades in. */
const FADE_IN_Z = -3400;
/** Past this the frame is blowing by the camera and is no longer a target. */
const PASS_Z = 300;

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

  const opacity = useTransform(z, [FADE_IN_Z, -2700, PASS_Z, 620], [0, 1, 1, 0]);
  // The photo resolves out of the wireframe outline as it approaches.
  const imageOpacity = useTransform(z, [-1900, -700], [0, 1]);

  /**
   * Hit testing is gated on DEPTH, not on opacity. A frame that has passed the
   * camera is invisible but enormous, and would swallow every click meant for
   * the frames behind it — but gating on opacity instead clipped the window
   * while a frame was still big and plainly visible, which is what made the
   * first frame feel dead. Depth is the honest test: anything between fading
   * in and blowing past is on screen, so it is a target.
   */
  const pointerEvents = useTransform(z, (v) =>
    v > FADE_IN_Z + 200 && v < PASS_Z ? "auto" : "none"
  );

  /**
   * Without preserve-3d (see the container below) the browser no longer sorts
   * these by depth on its own — it would paint and hit-test them in DOM order,
   * so the last frame in the list would sit in front of everything and win
   * every overlapping click, however far down the tunnel it was. Deriving the
   * stacking order from z puts both painting and hit testing back in the order
   * your eye reads: nearest in front.
   */
  const zIndex = useTransform(z, (v) => Math.round(v / 10) + 500);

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
      style={{ z, zIndex, opacity, pointerEvents, x: `${side * 46}%`, y: `${side * -5}%` }}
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
  /** Short label set sideways down the left edge of the tunnel. */
  edgeLabel,
}: {
  shots: TunnelShot[];
  header?: ReactNode;
  runway?: string;
  edgeLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0, 1], [-1.2, shots.length - 0.3]);
  const travel = useSpring(raw, { damping: 46, stiffness: 260, mass: 0.5 });

  // Scroll velocity, smoothed, folded to 0–1. This is what makes a flick of
  // the wheel land as a burst of speed rather than a jump.
  const velocity = useVelocity(travel);
  const boostRaw = useTransform(velocity, (v) => Math.min(1, Math.abs(v) / 3.2));
  const boost = useSpring(boostRaw, { damping: 32, stiffness: 180, mass: 0.4 });

  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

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
        {/* The tunnel itself: ruled floor and ceiling converging on the
            vanishing point the frames fly out of, plus speed-reactive
            streaks. This is what turns the black into somewhere. */}
        <SpeedStreaks boost={boost} className="pointer-events-none absolute inset-0 w-full h-full" />

        {/* The frames own the 3D context; everything else stays outside it so a
            frame passing the camera can't paint over the caption.

            No `transform-style: preserve-3d` here, deliberately. With it set
            alongside `perspective`, Chrome stops hit-testing into the
            transformed children altogether: every click landed on this
            container and the frames were simply not clickable, however plainly
            you could see them. `perspective` on its own still projects each
            frame's translateZ, so the picture is identical. What preserve-3d
            also did was sort the frames by depth when painting — that job now
            belongs to the zIndex each frame derives from its own z. */}
        <div className="absolute inset-0" style={{ perspective: `${PERSPECTIVE}px` }}>
          {shots.map((s, i) => (
            <Frame key={s.src} shot={s} index={i} travel={travel} />
          ))}
        </div>

        <div className="pointer-events-none absolute z-10 inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="pointer-events-none absolute z-10 inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-ink via-ink/55 to-transparent" />

        {header && (
          // pointer-events-none, or this full-width block sits on top of the
          // frames and eats clicks across the whole upper third.
          <div className="pointer-events-none absolute z-20 inset-x-0 top-0 pt-28 lg:pt-32 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">{header}</div>
          </div>
        )}

        {edgeLabel && (
          <div className="pointer-events-none absolute z-20 left-0 top-1/2 -translate-y-1/2 hidden lg:block">
            <span className="eyebrow text-on-ink-dim/45 block whitespace-nowrap origin-center -rotate-90">
              {edgeLabel}
            </span>
          </div>
        )}

        <div
          className={`pointer-events-none absolute z-20 bottom-[16%] max-w-[80vw] lg:max-w-[34vw] ${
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

        {/* Pit wall: a timing board along the bottom, so the stops are named
            and you can see how far through the run you are. */}
        <div className="pointer-events-none absolute z-20 inset-x-0 bottom-0 px-6 lg:px-12 pb-6 lg:pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-px bg-white/12 mb-4">
              <motion.div
                style={{ width: progress }}
                className="absolute left-0 top-0 h-px bg-accent-bright"
              />
            </div>
            <ol className="flex items-baseline justify-between gap-2">
              {shots.map((s, i) => (
                <li
                  key={s.src}
                  className={`eyebrow min-w-0 truncate transition-colors duration-300 ${
                    i === active ? "text-accent-bright" : "text-on-ink-dim/40"
                  } ${i === 0 || i === shots.length - 1 ? "" : "hidden sm:block"}`}
                >
                  <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hidden lg:inline"> · {s.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
