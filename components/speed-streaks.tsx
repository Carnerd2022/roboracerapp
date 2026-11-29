"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

/**
 * The tunnel the photo frames fly down: a ruled floor and ceiling converging
 * on the vanishing point, plus particles streaking past the camera.
 *
 * All of it is one canvas and one projection — sx = cx + x·focal/z — rather
 * than CSS 3D planes, which collapse to a sliver once the far end of the
 * plane passes behind the camera.
 *
 * `boost` is a 0–1 motion value read off scroll velocity. It raises the speed
 * and the brightness together, so a flick of the wheel lands as a gear change.
 * There is always a base speed underneath: the tunnel moves even when the page
 * is still, which is the whole point of it.
 */
export function SpeedStreaks({
  boost,
  className = "",
}: {
  boost: MotionValue<number>;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // ── Tunnel geometry, in world units ────────────────────────────────
    /** Floor and ceiling sit this far above and below the camera axis. */
    const WALL_Y = 0.46;
    /** Half-width of the ruled floor. */
    const HALF_W = 2.4;
    /** Rails running away from you, one every this many units across. */
    const RAIL_STEP = 0.4;
    /** Rungs crossing the floor, one every this many units down the tunnel. */
    const RUNG_STEP = 0.3;
    const Z_NEAR = 0.28;
    const Z_FAR = 4.2;

    /** zStep is how far it moved last frame — the length of its smear. */
    type P = { x: number; y: number; z: number; purple: boolean; zStep: number };
    const COUNT = 170;

    /** Spawn on a ring, never dead centre — a streak born at the vanishing
     *  point has nowhere to travel and just sits there as a dot. */
    const spawn = (p: P, far: boolean) => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.16 + Math.random() * 1.0;
      p.x = Math.cos(angle) * radius;
      p.y = Math.sin(angle) * radius * 0.72;
      p.z = far ? 1.3 + Math.random() * 0.4 : 0.06 + Math.random() * 1.6;
      p.purple = Math.random() < 0.3;
      return p;
    };

    const parts: P[] = Array.from({ length: COUNT }, () =>
      spawn({ x: 0, y: 0, z: 1, purple: false, zStep: 0 }, false)
    );

    let raf = 0;
    let last = performance.now();
    let running = true;
    /** How far the floor rungs have travelled, wrapped to one rung. */
    let phase = 0;

    const render = (b: number) => {
      const focal = Math.min(w, h) * 1.1;
      const cx = w / 2;
      const cy = h / 2;
      const px = (x: number, z: number) => cx + (x * focal) / z;
      const py = (y: number, z: number) => cy + (y * focal) / z;
      /** Everything fades out as it nears the vanishing point. */
      const depthFade = (z: number) => Math.max(0, 1 - z / Z_FAR);
      /** …and towards the left and right edges, so it isn't wallpaper. */
      const edgeFade = (sx: number) => {
        const d = Math.abs(sx - cx) / (w * 0.72);
        return Math.max(0, 1 - d * d);
      };

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";

      const lift = 0.55 + b * 0.75;

      for (const sign of [1, -1]) {
        const y = WALL_Y * sign;

        // Rails: straight runs away from you, converging on the vanishing point.
        for (let x = -HALF_W; x <= HALF_W + 1e-6; x += RAIL_STEP) {
          const x1 = px(x, Z_NEAR);
          const x2 = px(x, Z_FAR);
          const a = 0.34 * lift * edgeFade(px(x, 1.5));
          if (a < 0.004) continue;
          ctx.strokeStyle = `rgba(168, 85, 247, ${a})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x1, py(y, Z_NEAR));
          ctx.lineTo(x2, py(y, Z_FAR));
          ctx.stroke();
        }

        // Rungs: crossing the floor, sliding towards you. These are the part
        // your eye actually reads as speed.
        for (let k = 0; k < Math.ceil((Z_FAR - Z_NEAR) / RUNG_STEP); k++) {
          const z = Z_FAR - k * RUNG_STEP - phase;
          if (z < Z_NEAR) continue;
          const a = 0.6 * lift * depthFade(z);
          if (a < 0.004) continue;
          ctx.strokeStyle = `rgba(245, 243, 248, ${a})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px(-HALF_W, z), py(y, z));
          ctx.lineTo(px(HALF_W, z), py(y, z));
          ctx.stroke();
        }
      }

      // Carve the ruling back out of the middle band, so the grid reads as a
      // floor and a ceiling with clear air between them — and so it never
      // competes with the photograph flying through the centre.
      const carve = ctx.createLinearGradient(0, 0, 0, h);
      carve.addColorStop(0, "rgba(0,0,0,0)");
      carve.addColorStop(0.36, "rgba(0,0,0,0.58)");
      carve.addColorStop(0.5, "rgba(0,0,0,0.92)");
      carve.addColorStop(0.64, "rgba(0,0,0,0.58)");
      carve.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = carve;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      // Streaks. Each is drawn from where it was last frame to where it is
      // now, so the faster it moves the longer it smears — a long exposure.
      for (const p of parts) {
        const zPrev = p.z + p.zStep;
        const x1 = px(p.x, zPrev);
        const y1 = py(p.y, zPrev);
        const x2 = px(p.x, p.z);
        const y2 = py(p.y, p.z);

        const near = 1 - Math.min(1, p.z / 1.7);
        const alpha = near * near * (0.2 + b * 0.6);
        if (alpha < 0.012) continue;

        ctx.strokeStyle = p.purple
          ? `rgba(168, 85, 247, ${alpha})`
          : `rgba(245, 243, 248, ${alpha * 0.85})`;
        ctx.lineWidth = 0.6 + near * (1.1 + b * 1.8);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    };

    const frame = (now: number) => {
      if (!running) return;
      // Clamp dt so a backgrounded tab does not teleport the whole tunnel.
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const b = Math.max(0, Math.min(1, boost.get()));
      const speed = 0.34 + b * 2.4;
      const step = speed * dt;

      phase = (phase + step) % RUNG_STEP;
      for (const p of parts) {
        p.zStep = step;
        p.z -= step;
        if (p.z <= 0.045) spawn(p, true);
      }

      render(b);
      raf = requestAnimationFrame(frame);
    };

    // Re-draw on resize; while motion is off that redraw is the only one
    // there will be, so it cannot wait for the next animation frame.
    const ro = new ResizeObserver(() => {
      resize();
      if (still) render(0);
    });
    ro.observe(canvas);

    if (still) {
      // One static frame: the tunnel is drawn, nothing moves.
      render(0);
    } else {
      raf = requestAnimationFrame(frame);
    }

    // Stop burning frames while the tunnel is off screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (still) return;
        if (entry.isIntersecting && !running) {
          running = true;
          last = performance.now();
          raf = requestAnimationFrame(frame);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [boost]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
