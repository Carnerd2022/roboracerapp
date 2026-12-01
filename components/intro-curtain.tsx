"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * The opener. The wordmark sits on black with a window punched through the
 * middle of it, and the window flips through the robots before the curtain
 * lifts off the page.
 *
 * Every frame is held long enough to actually look at, and drawn with
 * object-contain, so nothing gets cropped out of shot — these are the renders
 * and they are the point of the thing.
 */

const FRAMES = [
  { src: "/years/lunala.webp", alt: "Lunala, our BIOBUZZ 2026-27 robot" },
  { src: "/tunnel/02.webp", alt: "Lunala's turret and shooter on the bench" },
  { src: "/years/decode.webp", alt: "Our DECODE 2025-26 robot" },
  { src: "/years/into-the-deep.webp", alt: "Our Into the Deep 2024-25 robot" },
  { src: "/years/centerstage.webp", alt: "Our Centerstage 2023-24 robot" },
  { src: "/years/power-play.webp", alt: "Our Power Play 2022-23 robot" },
];

/** Long enough to read the picture, short enough to still feel like a flip. */
const HOLD_MS = 470;
/** Beat before the first frame lands, so the wordmark arrives first. */
const LEAD_IN_MS = 340;
/** Extra time on the last frame before the curtain starts to go. */
const LINGER_MS = 420;
const EXIT_MS = 700;

/** Matches the pre-paint check in app/layout.tsx. */
const SESSION_KEY = "rr-intro-seen";

export function IntroCurtain() {
  const [index, setIndex] = useState(0);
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
    timers.current.push(
      setTimeout(finish, LEAD_IN_MS + FRAMES.length * HOLD_MS + LINGER_MS)
    );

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

  return (
    <div
      className={`intro-curtain fixed inset-0 z-[200] bg-ink grid place-items-center overflow-hidden cursor-pointer ${
        leaving ? "is-leaving" : ""
      }`}
      aria-label="Intro"
    >
      <div className="intro-curtain__inner px-5 w-full">
        <div className="flex items-center justify-center gap-[0.1em] font-display font-bold tracking-[-0.035em] leading-none text-[clamp(2.1rem,8.6vw,8.5rem)] text-on-ink">
          <span>Robo</span>

          <span // Taller than the cap height on purpose, so the renders are big
          // enough to actually read. 4:3, matching every source image, so
          // object-contain fills it edge to edge with nothing cropped.
          className="relative block h-[1.5em] w-[2em] shrink-0 overflow-hidden rounded-[0.09em] bg-white/[0.05] ring-1 ring-white/10">
            {FRAMES.map((frame, i) => (
              <Image
                key={frame.src}
                src={frame.src}
                alt={frame.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 768px) 40vw, 25vw"
                // A hard cut, not a crossfade: it reads as flipping through
                // a stack of photos, and it cannot be smeared into mush by a
                // throttled compositor the way a transition can.
                className="object-contain"
                style={{ opacity: i === index ? 1 : 0 }}
              />
            ))}
          </span>

          <span>
            Racers<span className="text-accent-bright">.</span>
          </span>
        </div>

        {/* One tick per picture, so it reads as a set rather than a flicker. */}
        <div className="mt-7 flex items-center justify-center gap-1.5">
          {FRAMES.map((frame, i) => (
            <span
              key={frame.src}
              className={`block h-px transition-all duration-300 ${
                i === index ? "w-7 bg-accent-bright" : "w-3 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
