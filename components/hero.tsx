"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { LunalaViewer } from "@/components/lunala-viewer";

/**
 * Robot-first hero: Lunala is the subject and fills the frame, the wordmark
 * runs across behind/over it, and the team copy sits small in the bottom-left.
 */
export function Hero() {
  return (
    <section className="section-ink relative min-h-screen w-full overflow-hidden">
      {/* The machine, centre stage */}
      <LunalaViewer
        className="absolute inset-0 z-10"
        stageClassName="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[86vw] lg:w-[58vw]"
        controlsClassName="absolute right-6 lg:right-12 bottom-32 lg:bottom-28 w-[min(420px,80vw)] justify-end"
      />

      {/* Name across the machine — the outline reads through it */}
      <span
        aria-hidden="true"
        className="wordmark-outline pointer-events-none select-none absolute z-20 left-1/2 -translate-x-1/2 top-[42%] -translate-y-1/2 font-display font-bold leading-none tracking-[-0.03em] text-[19vw] whitespace-nowrap"
      >
        LUNALA
      </span>

      {/* Copy, deliberately small against the robot */}
      <div className="absolute z-30 inset-x-0 bottom-0 px-6 lg:px-12 pb-12 lg:pb-14">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-xl"
          >
            <h1 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-3xl sm:text-4xl lg:text-5xl mb-4">
              We&apos;re RoboRacers,
              <span className="block">FTC Team {siteConfig.teamNumber}.</span>
            </h1>
            <p className="text-on-ink-dim leading-relaxed mb-7 max-w-md">
              A community FIRST Tech Challenge team from Dublin, California.
              This is Lunala, our {siteConfig.currentSeason} robot.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/robot"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-bright text-white font-medium rounded-full transition-colors"
              >
                This season
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center px-6 py-3 border border-line-ink hover:border-on-ink/40 text-on-ink font-medium rounded-full transition-colors"
              >
                Meet the team
              </Link>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-sm text-on-ink-dim/70 lg:text-right hidden lg:block max-w-[15rem]"
          >
            Drag Lunala to turn it. Move your cursor over it to see the CAD
            underneath.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
