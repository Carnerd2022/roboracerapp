"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="section-ink relative min-h-[92vh] w-full overflow-hidden flex items-end">
      {/* Lunala's wireframe, held well back so it reads as texture, not content */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-[-12%] top-[2%] w-[85%] lg:w-[62%] aspect-[1587/1378] opacity-[0.30]">
          <Image
            src="/lunala-cad-v2.png"
            alt=""
            fill
            priority
            className="object-contain"
            sizes="(max-width: 1024px) 85vw, 62vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-20 lg:pb-28 pt-40">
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
          className="font-display font-bold leading-[0.82] tracking-[-0.03em] text-[4.5rem] sm:text-[7rem] lg:text-[11rem] mb-10"
        >
          <span className="block text-on-ink">ROBO</span>
          <span className="block text-accent-bright">RACERS</span>
        </motion.h1>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-xl lg:text-2xl text-on-ink-dim max-w-xl leading-snug"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap gap-3 shrink-0"
          >
            <Link
              href="/robot"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-bright text-white font-medium rounded-full transition-colors"
            >
              See the robot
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
      </div>
    </section>
  );
}
