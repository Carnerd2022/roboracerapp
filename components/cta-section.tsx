"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ctas = [
  {
    title: "Join the team",
    description:
      "A student in the Bay Area who wants to build, wire or code? We recruit at the start of each season.",
    cta: "Get in touch",
    href: "/contact",
  },
  {
    title: "Sponsor us",
    description:
      "Back a student-run team. Logo placement, tax benefits, and a mention at every event we attend.",
    cta: "Become a sponsor",
    href: "/sponsors",
  },
  {
    title: "Bring us to you",
    description:
      "We run STEM workshops and scrimmages for schools, libraries and younger teams across the East Bay.",
    cta: "Book an event",
    href: "/outreach",
  },
];

export function CTASection() {
  return (
    <section className="section-ink relative py-28 lg:py-40 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6 }}
          className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl max-w-3xl mb-20"
        >
          Start your engine.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12"
        >
          {ctas.map((item) => (
            <div key={item.title} className="border-t border-line-ink pt-6">
              <h3 className="font-display text-2xl mb-3">{item.title}</h3>
              <p className="text-on-ink-dim leading-relaxed mb-6">
                {item.description}
              </p>
              <Link
                href={item.href}
                className="group inline-flex items-center gap-2 text-accent-bright hover:text-on-ink font-medium transition-colors"
              >
                {item.cta}
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
