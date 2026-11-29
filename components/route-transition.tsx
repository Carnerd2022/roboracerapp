"use client";

import { usePathname } from "next/navigation";

/** Side-on F1 silhouette, drawn for this. Nose and front wing lead on the right. */
function CarSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 130" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M18 26 h74 v13 h-74 z" />
        <path d="M14 20 h10 v34 h-10 z" />
        <path d="M40 39 h16 v18 h-16 z" />
        <path d="M56 57 C 96 57, 120 54, 150 44 C 162 40, 176 36, 190 36 C 196 36, 200 40, 200 46 L 200 58 C 236 60, 268 64, 300 72 L 300 86 L 56 86 Z" />
        <path d="M196 44 C 214 40, 232 42, 246 50 L 246 58 L 196 58 Z" />
        <path d="M208 36 C 226 30, 246 33, 256 44 l-7 5 C 240 41, 224 39, 210 43 Z" />
        <path d="M300 72 C 326 76, 352 82, 376 88 L 376 96 L 300 96 Z" />
        <path d="M352 96 h58 v10 h-58 z" />
        <path d="M404 90 h8 v22 h-8 z" />
        <path d="M86 86 h214 v8 h-214 z" />
      </g>
      <g fill="#0b0711" stroke="currentColor" strokeWidth="9">
        <circle cx="96" cy="88" r="28" />
        <circle cx="316" cy="92" r="24" />
      </g>
    </svg>
  );
}

/**
 * Plays on every route change. The div is keyed on the pathname, so navigating
 * remounts it and the CSS animations restart from zero — no state, no effect,
 * and nothing that depends on a JS animation loop finishing.
 */
export function RouteTransition() {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="route-veil fixed inset-0 z-[90] pointer-events-none overflow-hidden"
    >
      <div className="absolute inset-0 bg-ink" />
      <div className="route-car absolute top-1/2 w-[52vw] min-w-[340px] text-accent-bright">
        <span className="absolute right-full top-[42%] h-[2px] w-[34vw] bg-gradient-to-l from-accent-bright/70 to-transparent" />
        <span className="absolute right-full top-[58%] mt-3 h-[2px] w-[22vw] bg-gradient-to-l from-accent/50 to-transparent" />
        <CarSilhouette className="w-full h-auto" />
      </div>
    </div>
  );
}
