"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

/** Counts up from 0 when scrolled into view. The one bit of motion here that
 *  carries meaning, so it stays. */
function AnimatedCounter({
  target,
  suffix = "",
  duration = 1600,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
      else setCount(target);
    };
    requestAnimationFrame(animate);
  }, [inView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { label: "Seasons competing", value: siteConfig.stats.yearsActive, suffix: "" },
  { label: "Awards won", value: siteConfig.stats.awards, suffix: "" },
  { label: "Outreach hours", value: siteConfig.stats.outreachHours, suffix: "+" },
  { label: "Students mentored", value: siteConfig.stats.studentsMentored, suffix: "+" },
];

export function StatsDashboard() {
  return (
    <section className="relative bg-ink-raised text-on-ink py-28 lg:py-40 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-20"
        >
          <p className="eyebrow text-accent-bright mb-8">By the numbers</p>
          <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl">
            Six seasons in.
          </h2>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="border-t border-line-ink pt-5">
              <dd className="font-display font-bold leading-none text-5xl lg:text-7xl mb-3">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-on-ink-dim">
                {stat.label}
              </dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
