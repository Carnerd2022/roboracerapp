"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Boxes, RotateCcw } from "lucide-react";

const FRAMES = 24;
const STEP = 360 / FRAMES;
/** Frame 18 is azimuth 270° — the head-on view of the mechanism. */
const DEFAULT_FRAME = 18;
/** How far the pointer travels before advancing one frame. */
const DRAG_PX_PER_FRAME = 24;
/** Radius of the cursor spotlight that exposes the CAD layer. */
const SPOT = 190;

const wrap = (n: number) => ((n % FRAMES) + FRAMES) % FRAMES;

/**
 * Lunala, rendered as a 24-frame turntable you can drag, with the CAD layer
 * showing through under the cursor. The frames are ~3.4 MB, so nothing is
 * fetched until someone actually reaches for it.
 */
export function LunalaViewer({
  className = "",
  stageClassName = "w-full",
  controlsClassName = "mt-4",
}: {
  className?: string;
  /** Sizes and places the robot itself. */
  stageClassName?: string;
  /** Sizes and places the drag / CAD control bar, which the hero puts in a corner. */
  controlsClassName?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; frame: number } | null>(null);
  const requestedRef = useRef(false);

  const [frame, setFrame] = useState(DEFAULT_FRAME);
  const [spun, setSpun] = useState(false);
  const [cadReady, setCadReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [revealing, setRevealing] = useState(false);

  const preload = useCallback(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;
    const loadSet = (prefix: string) =>
      Promise.all(
        Array.from({ length: FRAMES }, (_, i) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.onload = img.onerror = () => resolve();
            img.src = `/lunala/v2/${prefix}-${i}.webp`;
          })
        )
      );
    loadSet("s").then(() => setSpun(true)).then(() => loadSet("c")).then(() => setCadReady(true));
  }, []);

  function setSpot(x: number, y: number) {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    setRevealing(true);
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    preload();
    dragRef.current = { x: event.clientX, frame };
    setDragging(true);
    setRevealing(false);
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

  const spotlight = `radial-gradient(circle ${SPOT}px at var(--mx) var(--my), #000 0%, #000 62%, transparent 100%)`;
  const aperture = showAll
    ? { opacity: 1 }
    : { opacity: revealing ? 1 : 0, WebkitMaskImage: spotlight, maskImage: spotlight };
  const azimuth = String(Math.round(frame * STEP)).padStart(3, "0");

  return (
    <div className={className}>
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => setRevealing(false)}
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
        className={`relative aspect-[820/701] select-none touch-pan-y [--mx:50%] [--my:50%] ${stageClassName} ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {spun ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/lunala/v2/s-${frame}.webp`}
            alt="Lunala, our BIOBUZZ 2026–27 competition robot"
            className="absolute inset-0 w-full h-full object-contain translate-y-[6%]"
            draggable={false}
          />
        ) : (
          <Image
            src="/lunala-solid-v2.png"
            alt="Lunala, our BIOBUZZ 2026–27 competition robot"
            fill
            priority
            className="object-contain translate-y-[6%]"
            sizes="(max-width: 1024px) 90vw, 46vw"
            draggable={false}
          />
        )}

        <div aria-hidden="true" className="absolute inset-0 transition-opacity duration-200" style={aperture}>
          {spun ? (
            cadReady ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/lunala/v2/c-${frame}.webp`}
                alt=""
                className="absolute inset-0 w-full h-full object-contain translate-y-[6%]"
                draggable={false}
              />
            ) : null
          ) : (
            <Image
              src="/lunala-cad-v2.png"
              alt=""
              fill
              className="object-contain translate-y-[6%]"
              sizes="(max-width: 1024px) 90vw, 46vw"
              draggable={false}
            />
          )}
        </div>
      </div>

      <div className={`flex items-center gap-3 ${controlsClassName}`}>
        <RotateCcw size={13} className="text-accent-bright shrink-0" />
        <span className="eyebrow text-on-ink-dim">Drag to rotate</span>
        <span className="flex-1 h-px bg-line-ink" />
        <span className="eyebrow text-on-ink tabular-nums">{azimuth}°</span>
        <button
          type="button"
          onClick={() => { preload(); setShowAll((v) => !v); }}
          aria-pressed={showAll}
          className="eyebrow inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-line-ink hover:border-on-ink/40 text-on-ink transition-colors"
        >
          <Boxes size={13} className="text-accent-bright" />
          {showAll ? "Hide CAD" : "Show CAD"}
        </button>
      </div>
    </div>
  );
}
