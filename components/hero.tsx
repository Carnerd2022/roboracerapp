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
    <section className="section-ink relative w-full overflow-hidden lg:min-h-screen">
      {/* The machine, centre stage */}
      <LunalaViewer
        className="relative px-6 pt-28 lg:p-0 lg:absolute lg:inset-0 lg:z-10"
        stageClassName="mx-auto w-full max-w-[440px] lg:max-w-none lg:absolute lg:left-1/2 lg:top-[44%] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[min(58vw,72vh)]"
        controlsClassName="mt-5 lg:mt-0 lg:absolute lg:right-12 lg:bottom-[12vh] lg:w-[min(420px,40vw)] lg:justify-end"
      />

      {/* Name across the machine — the outline reads through it */}
      <span
        aria-hidden="true"
        className="wordmark-outline pointer-events-none select-none absolute z-20 left-1/2 -translate-x-1/2 top-[22%] lg:top-[42%] -translate-y-1/2 font-display font-bold leading-none tracking-[-0.03em] text-[19vw] whitespace-nowrap"
      >
        LUNALA
      </span>

      {/* Copy, deliberately small against the robot */}
      <div className="relative z-30 px-6 lg:px-12 pt-10 pb-14 lg:pt-0 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-[6vh]">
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

        </div>
      </div>
    </section>
  );
}
