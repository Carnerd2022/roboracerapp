"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { LunalaViewer } from "@/components/lunala-viewer";

export function Hero() {
  return (
    <section className="section-ink relative min-h-screen w-full overflow-hidden flex items-center">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-16 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="eyebrow text-on-ink-dim mb-8"
            >
              FTC Team {siteConfig.teamNumber} — Dublin, California
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[0.82] tracking-[-0.03em] text-[4rem] sm:text-[6rem] lg:text-[8.5rem] mb-8"
            >
              <span className="block text-on-ink">ROBO</span>
              <span className="block text-accent-bright">RACERS</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-lg lg:text-xl text-on-ink-dim max-w-md leading-snug mb-9"
            >
              {siteConfig.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap gap-3"
            >
              <Link
                href="/robot"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-bright text-white font-medium rounded-full transition-colors"
              >
                See the build
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/sponsors"
                className="inline-flex items-center px-7 py-3.5 border border-line-ink hover:border-on-ink/40 text-on-ink font-medium rounded-full transition-colors"
              >
                Sponsor us
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <LunalaViewer />
          </motion.div>
        </div>
      </div>

      {/* Sits ABOVE the robot: the outline crosses over it so the name still
          reads through the machine, rather than hiding behind it. */}
      <span
        aria-hidden="true"
        className="wordmark-outline pointer-events-none select-none absolute z-20 right-[-3%] top-[46%] -translate-y-1/2 font-display font-bold leading-none tracking-[-0.03em] text-[13vw] hidden lg:block"
      >
        LUNALA
      </span>
    </section>
  );
}
