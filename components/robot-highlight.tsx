"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Boxes, RotateCcw } from "lucide-react";

const robot = {
  name: "LUNALA",
  season: "BIOBUZZ 2026–27",
};

const FRAMES = 24;
const STEP = 360 / FRAMES;
/** Frame 8 is azimuth 120° — the angle the robot reads as facing you. */
const DEFAULT_FRAME = 8;
/** How far the pointer travels before advancing one frame. */
const DRAG_PX_PER_FRAME = 24;
/** On-screen width of the winged-crescent aperture, in px. */
const MOTIF_W = 440;
/** Intrinsic ratio of public/lunala-mask.svg (440 x 300). */
const MOTIF_RATIO = 300 / 440;

const wrap = (n: number) => ((n % FRAMES) + FRAMES) % FRAMES;

export function RobotHighlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; frame: number } | null>(null);
  const requestedRef = useRef(false);

  const [frame, setFrame] = useState(DEFAULT_FRAME);
  const [spun, setSpun] = useState(false); // swapped to turntable frames
  const [cadReady, setCadReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [revealing, setRevealing] = useState(false);

  // Robot and wordmark drift in opposite directions as the section passes,
  // so the two layers separate instead of moving as one flat picture.
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const depth = reduceMotion ? 0 : 1;
  const robotY = useTransform(scrollYProgress, [0, 1], [55 * depth, -55 * depth]);
  const wordY = useTransform(scrollYProgress, [0, 1], [-34 * depth, 34 * depth]);

  /** Fetch the turntable the first time someone actually reaches for it. */
  const preload = useCallback(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;

    const loadSet = (prefix: string) =>
      Promise.all(
        Array.from({ length: FRAMES }, (_, i) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.onload = img.onerror = () => resolve();
            img.src = `/lunala/${prefix}-${i}.webp`;
          })
        )
      );

    loadSet("s")
      .then(() => setSpun(true))
      .then(() => loadSet("c"))
      .then(() => setCadReady(true));
  }, []);

  /** Centres the Lunala-shaped aperture on the cursor. */
  function setSpot(x: number, y: number) {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--mpx", `${x - MOTIF_W / 2}px`);
    el.style.setProperty("--mpy", `${y - (MOTIF_W * MOTIF_RATIO) / 2}px`);
    setRevealing(true);
  }

  function clearSpot() {
    setRevealing(false);
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    preload();
    dragRef.current = { x: event.clientX, frame };
    setDragging(true);
    clearSpot();  // spinning, not inspecting
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) {
      if (!showAll) {
        const box = event.currentTarget.getBoundingClientRect();
        setSpot(event.clientX - box.left, event.clientY - box.top);
      }
      return;
    }
    const delta = Math.round((event.clientX - drag.x) / DRAG_PX_PER_FRAME);
    setFrame(wrap(drag.frame - delta));
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    dragRef.current = null;
    setDragging(false);
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  }

  // The winged crescent is the window the x-ray shows through. Its alpha is
  // the mask, and the drop-shadow traces that same silhouette so the shape
  // itself reads as it moves.
  const apertureStyle = showAll
    ? { opacity: 1 }
    : {
        opacity: revealing ? 1 : 0,
        WebkitMaskImage: "url(/lunala-mask.svg)",
        maskImage: "url(/lunala-mask.svg)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: `${MOTIF_W}px auto`,
        maskSize: `${MOTIF_W}px auto`,
        WebkitMaskPosition: "var(--mpx) var(--mpy)",
        maskPosition: "var(--mpx) var(--mpy)",
        filter: "drop-shadow(0 0 12px rgba(168,85,247,0.55))",
      };
  const azimuth = String(Math.round(frame * STEP)).padStart(3, "0");

  return (
    <section
      ref={sectionRef}
      className="section-ink relative py-24 lg:py-32 overflow-hidden"
    >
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

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9 }}
        className="relative mt-6 lg:mt-2"
      >
        <motion.span
          style={{ y: wordY }}
          aria-hidden="true"
          className="wordmark-outline pointer-events-none select-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 font-display font-bold leading-none tracking-[-0.03em] whitespace-nowrap text-[26vw]"
        >
          {robot.name}
        </motion.span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(124,58,237,0.20) 0%, transparent 65%)",
          }}
        />

        <motion.div
          style={{ y: robotY }}
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={clearSpot}
          role="slider"
          tabIndex={0}
          aria-label="Rotate Lunala"
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuenow={Math.round(frame * STEP)}
          aria-valuetext={`${Math.round(frame * STEP)} degrees`}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            preload();
            setFrame((f) => wrap(f + (e.key === "ArrowRight" ? 1 : -1)));
          }}
          className={`relative z-10 mx-auto w-[min(880px,78vw)] aspect-[820/701] select-none touch-pan-y [--mpx:-9999px] [--mpy:-9999px] ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {spun ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/lunala/s-${frame}.webp`}
              alt="Lunala, our BIOBUZZ 2026–27 competition robot"
              className="absolute inset-0 w-full h-full object-contain"
              draggable={false}
            />
          ) : (
            <Image
              src="/lunala-solid.png"
              alt="Lunala, our BIOBUZZ 2026–27 competition robot"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 78vw, 880px"
              priority
              draggable={false}
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-200"
            style={apertureStyle}
          >
            {spun ? (
              cadReady ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`/lunala/c-${frame}.webp`}
                  alt=""
                  className="absolute inset-0 w-full h-full object-contain"
                  draggable={false}
                />
              ) : null
            ) : (
              <Image
                src="/lunala-cad.png"
                alt=""
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 78vw, 880px"
                draggable={false}
              />
            )}
          </div>
        </motion.div>

        {/* Helios-style rotation readout */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-4 flex items-center gap-3">
          <RotateCcw size={14} className="text-accent-bright shrink-0" />
          <span className="eyebrow text-on-ink-dim">Drag to rotate</span>
          <span className="flex-1 h-px bg-line-ink" />
          <span className="eyebrow text-on-ink tabular-nums">{azimuth}°</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-7xl mx-auto px-6 lg:px-12 mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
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
            onClick={() => {
              preload();
              setShowAll((v) => !v);
            }}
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
