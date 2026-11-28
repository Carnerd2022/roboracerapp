"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { sponsors } from "@/lib/sponsors";

export function SponsorsCarousel() {
  const looped = [...sponsors, ...sponsors];

  return (
    // Follows the stats section, which is also paper — the two read as one
    // light chapter, so this one doesn't restate the full top padding.
    <section className="section-paper relative pt-8 pb-28 lg:pb-40 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 lg:px-12 mb-16"
      >
        <p className="eyebrow text-accent-deep mb-8">Sponsors</p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl max-w-2xl">
            Powered by {sponsors.length}.
          </h2>
          <p className="text-on-paper-dim max-w-sm text-lg leading-relaxed">
            Parts, entry fees and travel for a student-run team. None of this
            happens without them.
          </p>
        </div>
      </motion.div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 lg:w-40 bg-gradient-to-r from-paper to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 lg:w-40 bg-gradient-to-l from-paper to-transparent z-10 pointer-events-none" />

        <div className="flex gap-4 animate-scroll">
          {looped.map((sponsor, index) => {
            const tile = (
              <Image
                src={sponsor.logo}
                alt={sponsor.name}
                fill
                className="object-contain p-7"
                sizes="240px"
              />
            );
            const tileClass =
              "relative flex-shrink-0 w-[240px] h-[120px] rounded-xl bg-paper-raised border border-line-paper transition-colors hover:border-accent/40";
            return sponsor.url ? (
              <a
                key={`${sponsor.name}-${index}`}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${sponsor.name}`}
                className={tileClass}
              >
                {tile}
              </a>
            ) : (
              <div key={`${sponsor.name}-${index}`} className={tileClass}>
                {tile}
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-16">
        <Link
          href="/sponsors"
          className="group inline-flex items-center gap-2 text-accent-deep hover:text-on-paper font-medium transition-colors"
        >
          Become a sponsor
          <ArrowRight
            size={17}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </Link>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 70s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-scroll {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
