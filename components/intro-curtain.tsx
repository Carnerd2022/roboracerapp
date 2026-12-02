"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * The opener: a race start.
 *
 * Start-gantry lights fill one per season while the stage runs the roll call
 * of every robot we've built, oldest first, so the last thing you see before
 * the curtain lifts is this season's machine. Then the lights go out — which
 * on a grid means go — and the page is underneath.
 *
 * Deliberately built from this site's own vocabulary rather than anyone
 * else's: the bordered frame and the `01 / title / meta` caption are the depth
 * tunnel's, the accent rail is its progress rail, and the pit board at the
 * bottom carries the team number. The photo is a full-width stage, not a slot
 * punched through a wordmark.
 *
 * The season names and meta lines are kept in step with components/robot-years.tsx.
 */

const FRAMES = [
  {
    src: "/years/power-play.webp",
    title: "Power Play",
    meta: "Season 2022–23",
    alt: "Our Power Play robot, 2022–23",
  },
  {
    src: "/years/centerstage.webp",
    title: "Centerstage",
    meta: "Season 2023–24",
    alt: "Our Centerstage robot, 2023–24",
  },
  {
    src: "/years/into-the-deep.webp",
    title: "Into the Deep",
    meta: "Season 2024–25",
    alt: "Our Into the Deep robot, 2024–25",
  },
  {
    src: "/years/decode.webp",
    title: "DECODE",
    meta: "Season 2025–26",
    alt: "Our DECODE robot, 2025–26",
  },
  {
    src: "/tunnel/02.webp",
    title: "On the bench",
    meta: "Lunala · Turret + shooter",
    alt: "Lunala's turret and shooter assembly on the bench",
  },
  {
    src: "/years/lunala.webp",
    title: "Lunala",
    meta: "Season 2026–27 · BIOBUZZ",
    alt: "Lunala, our BIOBUZZ 2026–27 robot",
  },
];

/** Long enough to read the picture, short enough to still feel like a flip. */
const HOLD_MS = 430;
/** Beat before the roll call starts, so the composition arrives first. */
const LEAD_IN_MS = 300;
/** Extra time on Lunala before the lights go out. */
const LINGER_MS = 420;
/** Lights out, then go. */
const GO_MS = 260;
const EXIT_MS = 700;
/** The rail sweeps for exactly as long as the roll call runs. */
const RAIL_MS = LEAD_IN_MS + FRAMES.length * HOLD_MS + LINGER_MS;

/** Matches the pre-paint check in app/layout.tsx. */
const SESSION_KEY = "rr-intro-seen";

export function IntroCurtain() {
  const [index, setIndex] = useState(0);
  const [lightsOut, setLightsOut] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  /** What body overflow was before the curtain locked it. */
  const previousOverflow = useRef("");

  /**
   * Decided once, on the first client render — before any effect has had the
   * chance to write the flag. Reading it inside the effect instead meant that
   * if the effect ever ran twice, the second pass saw the flag the first pass
   * had just written and tore the curtain down on the spot.
   *
   * On the server this is false, so the curtain is in the server HTML and the
   * first client render agrees with it. No hydration mismatch, no flash.
   */
  const [skipEntirely] = useState(() => {
    if (typeof document === "undefined") return false;
    if (document.documentElement.dataset.introSeen === "1") return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setLightsOut(true);
    setLeaving(true);
    // Hand scrolling back here rather than in the effect cleanup. When the
    // curtain is done this component returns null, which removes its DOM but
    // does NOT unmount the component — so that cleanup never runs, and the
    // page was left permanently unscrollable. The curtain is already
    // pointer-events-none on the way out, so releasing early costs nothing.
    document.body.style.overflow = previousOverflow.current;
    timers.current.push(setTimeout(() => setDone(true), EXIT_MS));
  }, []);

  useEffect(() => {
    // Second visit this session, or motion is turned off: there is nothing to
    // play. The markup is already hidden by CSS before first paint, so this
    // only takes it out of the tree.
    if (skipEntirely) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(true);
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private window — the intro just plays again next load */
    }

    const { body } = document;
    previousOverflow.current = body.style.overflow;
    body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    for (let i = 1; i < FRAMES.length; i++) {
      timers.current.push(
        setTimeout(() => setIndex(i), LEAD_IN_MS + i * HOLD_MS)
      );
    }
    const lightsOutAt = RAIL_MS;
    timers.current.push(setTimeout(() => setLightsOut(true), lightsOutAt));
    timers.current.push(setTimeout(finish, lightsOutAt + GO_MS));

    const local = timers.current;
    return () => {
      local.forEach(clearTimeout);
      body.style.overflow = previousOverflow.current;
    };
  }, [finish, skipEntirely]);

  // Let anyone who has seen it before get on with their day.
  useEffect(() => {
    if (done) return;
    const skip = (event: KeyboardEvent | MouseEvent) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape" && event.key !== " ") {
        return;
      }
      finish();
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("click", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("click", skip);
    };
  }, [done, finish]);

  if (done) return null;

  const shot = FRAMES[index];

  return (
    <div
      className={`intro-curtain asphalt fixed inset-0 z-[200] grid place-items-center overflow-hidden cursor-pointer ${
        leaving ? "is-leaving" : ""
      }`}
      aria-label="Intro"
    >
      <div className="intro-curtain__inner w-full px-5 sm:px-8">
        {/*
          One aligned column, and a container query rather than viewport units,
          so the wordmark is sized against the column it sits in. Sizing it in
          vw while the column was sized in vh made it overflow its own column
          on a landscape phone, where the two diverge.
        */}
        <div className="intro-curtain__col @container mx-auto w-[min(100%,56vh)] lg:w-[min(100%,71vh)] max-w-[720px]">
          {/* Pit board, top */}
          <div className="intro-curtain__board flex items-baseline justify-between gap-3">
            <span className="eyebrow text-on-ink-dim/70">FIRST Tech Challenge</span>
            <span className="eyebrow text-on-ink-dim/70">Dublin, CA</span>
          </div>
          <div className="intro-curtain__board mt-2.5 h-px bg-white/12" />

          {/* Start gantry: one light per robot, lit as it comes up, then all
              out together on the last beat. */}
          <div className="intro-curtain__lights mt-5 sm:mt-7 flex items-center justify-center gap-2.5 sm:gap-3">
            {FRAMES.map((frame, i) => (
              <span
                key={frame.src}
                // No transition: background-color and box-shadow animate on
                // the main thread, and a throttled rAF strands them part-way
                // — measured, the lights simply never filled in. A real start
                // light snaps on anyway, so this is both safer and truer.
                className={`block h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full ${
                  !lightsOut && i <= index
                    ? "bg-accent-bright shadow-[0_0_14px_2px_rgba(168,85,247,0.5)]"
                    : "bg-white/12"
                }`}
              />
            ))}
          </div>

          {/* The stage. 4:3, which is the native ratio of every one of these
              photos, so object-contain fills it edge to edge with nothing
              cropped and nothing letterboxed. */}
          <div className="intro-curtain__stage relative mt-5 sm:mt-7 aspect-[4/3] w-full overflow-hidden border border-white/15 bg-white/[0.03]">
            {FRAMES.map((frame, i) => (
              <Image
                key={frame.src}
                src={frame.src}
                alt={frame.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 640px) 92vw, 720px"
                // A hard cut, not a crossfade: it reads as flipping through a
                // stack of photos, and it cannot be smeared into mush by a
                // throttled compositor the way a transition can.
                className="object-contain"
                style={{ opacity: i === index ? 1 : 0 }}
              />
            ))}
          </div>

          {/* Caption, in the depth tunnel's grammar. */}
          <div className="intro-curtain__caption mt-4 flex items-start gap-3.5">
            <span className="font-display font-bold text-2xl leading-none text-on-ink/25 tabular-nums pt-px">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold tracking-[-0.02em] text-xl sm:text-2xl leading-none text-on-ink truncate">
                {shot.title}
              </p>
              <p className="eyebrow text-on-ink-dim mt-1.5 truncate">{shot.meta}</p>
            </div>
          </div>

          {/* The wordmark, filling the column. */}
          <p className="intro-curtain__wordmark mt-6 sm:mt-8 font-display font-bold tracking-[-0.045em] leading-[0.82] text-[17.8cqw] text-on-ink">
            RoboRacers
          </p>

          {/* Progress rail + pit board, bottom */}
          <div className="intro-curtain__rail relative mt-4 h-px overflow-hidden bg-white/12">
            {/* A keyframe animation, not a transition. Measured, BOTH a width
                transition and a transform transition got stranded part-way by
                a throttled rAF and never caught up with the roll call — but a
                compositor keyframe animation runs regardless, which is the
                same reason the curtain's own fades are keyframes. It sweeps
                continuously over exactly the length of the roll call. */}
            <div
              className="intro-curtain__rail-fill absolute inset-0 bg-accent-bright"
              style={{ animationDuration: `${RAIL_MS}ms` }}
            />
          </div>
          <div className="intro-curtain__board mt-2.5 flex items-baseline justify-between gap-3">
            <span className="eyebrow text-on-ink-dim/70">Team 16481</span>
            <span className="eyebrow text-on-ink-dim/40">Tap to skip</span>
          </div>
        </div>
      </div>
    </div>
  );
}
