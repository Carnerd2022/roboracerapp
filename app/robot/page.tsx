"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Cpu,
  Ruler,
  Zap,
  Target,
  RotateCcw,
  Layers,
  Boxes,
  Wind,
  ArrowRight,
  ChevronDown,
  Archive,
  Sprout,
} from "lucide-react";

const robotSpecs = {
  name: "OUR ROBOT",
  season: "DECODE 2025-2026",
  dimensions: '18" × 18" × 18"',
  drivetrain: "Mecanum 4WD",
  language: "Java / FTC SDK",
};

const subsystems = [
  {
    icon: Target,
    name: "DEPOSIT",
    tagline: "Precision artifact placement",
    description:
      "Adjustable hood with helix gears. Range of 30°–60° to allow for flat shots that reduce artifact bounce-outs at the goal.",
    highlights: ["Adjustable hood", "30°–60° range", "Helix gear actuation"],
  },
  {
    icon: RotateCcw,
    name: "TURRET",
    tagline: "Full 360° tracking",
    description:
      "Ball-bearing integrated shooting system driven by a motor for 360° motion. Smooth turns and precise aim with fully 3D-printed custom gear teeth for accurate turning.",
    highlights: ["Ball-bearing integrated", "360° motion", "Custom 3D-printed gears"],
  },
  {
    icon: Wind,
    name: "INTAKE",
    tagline: "High-volume collection",
    description:
      "Intake sized to take numerous artifacts at once. A ramp pulls collected artifacts up onto the transfer plate with ease.",
    highlights: ["High capacity", "Ramp-fed transfer plate", "Wide pickup zone"],
  },
  {
    icon: Layers,
    name: "TRANSFER",
    tagline: "Sub-second cycle time",
    description:
      "Greater than 0.7 second cycle time to shoot all 3 balls from transfer. Custom 'Flickers' integrated with color sensors flick the required artifacts upwards into the deposit.",
    highlights: ["<0.7s cycle", "Color sensors", "Custom Flickers"],
  },
  {
    icon: Boxes,
    name: "VECTOR",
    tagline: "Smart artifact funneling",
    description:
      "Helps vector incoming balls with passive rollers. Funnels ball direction directly into the transfer system, increasing intake reliability.",
    highlights: ["Passive rollers", "Directional funneling", "Reliability boost"],
  },
];

const goals = [
  "Consistently score artifacts",
  "Fast sorting mechanism",
  "Modular subsystems",
  "Adaptive robot",
];

// Past robots — edit these as you build new ones
// Drop CAD renders into public/robots/decode.png, into-the-deep.png, etc.
const pastRobots = [
  {
    slug: "lunala",
    season: "LUNALA",
    year: "2026-2027",
    image: "/lunala-solid-v2.png",
    status: "Current Season",
    summary:
      "This season's machine for BIOBUZZ, designed in Onshape and built in-house — a turret-mounted shooter on a belt drive, over a laser-cut and machined frame.",
    highlights: ['15.3" × 23.6" footprint', "Turret + shooter", "Built from our CAD"],
  },
  {
    slug: "decode",
    season: "DECODE",
    year: "2025-2026",
    image: "/decode.png",
    status: "Past Season",
    summary:
      "Our DECODE robot features 5 custom subsystems — adjustable deposit hood, ball-bearing turret, high-capacity intake, sub-second transfer, and a vectoring system for smart artifact routing.",
    highlights: ["5 subsystems", "Real-time SLAM", "Sub-0.7s cycle"],
  },
  {
    slug: "into-the-deep",
    season: "INTO THE DEEP",
    year: "2024-2025",
    image: "/into.png",
    status: "Past Season",
    summary:
      "Our INTO THE DEEP robot focused on sample collection and specimen scoring. Built around a precise scoring arm and a fast intake system that could handle both game pieces seamlessly.",
    highlights: ["Scoring arm", "Dual game-piece handling", "Think Award winner"],
  },
  {
    slug: "centerstage",
    season: "CENTERSTAGE",
    year: "2023-2024",
    image: "/robots/centerstage.png",
    status: "Past Season",
    summary:
      "Our CENTERSTAGE robot stacked pixels with precision using a custom linear slide system. Tuned for fast cycle times and reliable autonomous routines that put pixels exactly where we needed them.",
    highlights: ["Linear slides", "Pixel stacking", "Fast autonomous"],
  },
  {
    slug: "power-play",
    season: "POWER PLAY",
    year: "2022-2023",
    image: "/power.png",
    status: "Past Season",
    summary:
      "Our POWER PLAY robot was built for vertical reach and cone manipulation. Took home Finalist Alliance Captain and the Inspire Award at the East Bay League Tournament that season.",
    highlights: ["Telescoping lift", "Cone manipulation", "Inspire Award"],
  },
];

export default function RobotPage() {
  const [openSeason, setOpenSeason] = useState<number | null>(0);

  // Cards on the home page link here as /robot#decode etc.
  useEffect(() => {
    const slug = window.location.hash.replace("#", "");
    if (!slug) return;
    const index = pastRobots.findIndex((r) => r.slug === slug);
    if (index < 0) return;
    // The hash is only readable on the client, so opening the right entry has
    // to happen after mount — there is no render-time source for it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenSeason(index);
    // Wait for the entry to expand, or we scroll to where it used to be.
    const timer = setTimeout(() => {
      document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 260);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen pt-32 pb-24">

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="eyebrow text-accent-bright">
            The Build // {robotSpecs.season}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
        >
          Engineered to
          <span className="block text-accent-bright">compete.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg lg:text-xl text-on-ink-dim max-w-3xl leading-relaxed mb-20"
        >
          Every season we design and build a robot from the ground up &mdash;
          tuned for the season&apos;s challenge, refined through iteration, and
          built to win matches. Here&apos;s a look under the hood of our{" "}
          <span className="text-accent-bright font-medium">DECODE</span> machine.
        </motion.p>

        {/* Big CAD render area — uses /robot-render.png if available */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[16/10] lg:aspect-[16/8] rounded-xl overflow-hidden ring-1 ring-white/5 mb-20 bg-black"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)]" />

          <Image
            src="/decode.png"
            alt="DECODE robot"
            fill
            className="object-contain p-4 relative z-10"
            priority
          />

          <div className="absolute top-6 right-1/2 translate-x-1/2 z-20 flex items-center gap-2 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-full border border-green-500/50">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="font-mono text-[10px] text-green-400 tracking-wider">
              COMPETITION READY
            </span>
          </div>
        </motion.div>

        {/* Spec strip — no weight, 3 cards now */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-32"
        >
          <SpecCard icon={Ruler} label="DIMENSIONS" value={robotSpecs.dimensions} />
          <SpecCard icon={Zap} label="DRIVETRAIN" value={robotSpecs.drivetrain} />
          <SpecCard icon={Cpu} label="STACK" value={robotSpecs.language} />
        </motion.div>

        {/* Design goals */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="eyebrow text-accent-bright">
              Design Goals
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-12"
          >
            What we built it for.
          </motion.h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {goals.map((goal, index) => (
              <motion.div
                key={goal}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="relative p-5 rounded-lg bg-ink-raised ring-1 ring-white/5 transition-colors overflow-hidden"
              >
                <div className="font-mono text-[10px] text-on-ink-dim mb-3">
                  0{index + 1}
                </div>
                <p className="font-display text-base text-white leading-tight">{goal}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Subsystems */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="eyebrow text-accent-bright">
              Subsystems
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
          >
            Under the hood.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-on-ink-dim max-w-2xl mb-12"
          >
            Five custom-engineered subsystems working in unison. Each one
            designed, prototyped, and tuned for this season&apos;s challenge.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subsystems.map((sys, index) => {
              const Icon = sys.icon;
              return (
                <motion.div
                  key={sys.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="group relative p-7 rounded-lg bg-ink-raised ring-1 ring-white/5 transition-all overflow-hidden"
                >
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-on-ink-dim tracking-wider">
                    0{index + 1} / 0{subsystems.length}
                  </div>

                  <div className="relative w-12 h-12 rounded-md bg-white/5 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:border-accent transition-all">
                    <Icon size={20} className="text-accent-bright group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white tracking-wider mb-1">
                    {sys.name}
                  </h3>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent-bright mb-4">
                    {sys.tagline}
                  </p>

                  <p className="text-on-ink-dim leading-relaxed text-sm mb-5">
                    {sys.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {sys.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-mono px-2 py-1 rounded-full bg-white/5 text-accent-bright"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PAST ROBOTS DROPDOWN section */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Archive size={16} className="text-accent-bright" />
            <span className="eyebrow text-accent-bright">
              Robot Garage
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
          >
            Every machine we&apos;ve built.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-on-ink-dim max-w-2xl mb-12"
          >
            Four seasons, four robots &mdash; and a fifth on the bench right
            now. Click any one to see how it was built.
          </motion.p>

          <div className="space-y-3">
            {/* BIOBUZZ 2026-2027 — the season in progress. Kept out of the
                pastRobots array on purpose: that renderer needs a robot.image
                for next/image fill, and there's no render to show yet. */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="relative rounded-lg border border-amber-500/40 bg-gradient-to-br from-amber-950/30 via-black to-lime-950/20 overflow-hidden"
            >
              {/* Honeycomb — nods to the biodiversity theme */}
              <div
                className="absolute inset-0 opacity-[0.15] pointer-events-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill='none' stroke='%23fbbf24' stroke-width='1'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5z'/%3E%3Cpath d='M13.99 -15.75l13 7.5v15l-13 7.5L1 6.75v-15l12.99-7.5z'/%3E%3Cpath d='M13.99 34.25l13 7.5v15l-13 7.5L1 56.75v-15l12.99-7.5z'/%3E%3C/g%3E%3C/svg%3E\")",
                }}
              />
              <div className="absolute -top-24 -right-12 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

              <div className="relative p-5 lg:p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-md bg-amber-500/15 border border-amber-500/40 flex items-center justify-center flex-shrink-0">
                      <Sprout size={18} className="text-amber-400" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400/90 mb-1">
                        2026-2027 &middot; IN DEVELOPMENT
                      </p>
                      <h3 className="font-display text-xl lg:text-2xl text-white">
                        BIOBUZZ
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-lime-500/40 flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
                    <span className="font-mono text-[10px] tracking-[0.2em] text-lime-300">
                      NEW SEASON
                    </span>
                  </div>
                </div>

                <p className="text-on-ink-dim leading-relaxed mb-5 max-w-3xl">
                  FIRST kicked off{" "}
                  <span className="text-amber-200 font-medium">BIOBUZZ</span>{" "}
                  on September 12 &mdash; a biodiversity-inspired challenge
                  built around{" "}
                  <span className="text-amber-200 font-medium">Pollen</span>,
                  three-inch scoring balls that behave a lot like last
                  season&apos;s Artifacts. We&apos;re deep in CAD and
                  prototyping. The robot lands here the moment it&apos;s built.
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {["Presented by RTX", "Pollen scoring", "In CAD"].map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-1 rounded-full bg-amber-900/25 border border-amber-700/50 text-amber-200/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {pastRobots.map((robot, index) => {
              const isOpen = openSeason === index;
              return (
                <div
                  key={robot.season}
                  id={robot.slug}
                  className="rounded-lg ring-1 ring-white/5 bg-ink-raised overflow-hidden transition-colors scroll-mt-28"
                >
                  <button
                    onClick={() => setOpenSeason(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-5 lg:p-6 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="font-mono text-[10px] text-on-ink-dim tracking-wider">
                        0{index + 1}
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.2em] text-accent-bright mb-1">
                          {robot.year} &middot; {robot.status.toUpperCase()}
                        </p>
                        <h3 className="font-display text-xl lg:text-2xl text-white">
                          {robot.season}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-accent-bright flex-shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 lg:px-6 pb-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                          <div className="relative aspect-square rounded-lg overflow-hidden ring-1 ring-white/5 bg-black">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)]" />
                            <Image
                              src={robot.image}
                              alt={`${robot.season} robot`}
                              fill
                              className="object-contain p-4 relative z-10"
                            />
                          </div>
                          <div>
                            <p className="text-on-ink-dim leading-relaxed mb-5">
                              {robot.summary}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {robot.highlights.map((h) => (
                                <span
                                  key={h}
                                  className="text-[10px] font-mono px-2 py-1 rounded-full bg-white/5 text-accent-bright"
                                >
                                  {h}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative p-8 lg:p-12 rounded-xl ring-1 ring-white/5 bg-ink-raised overflow-hidden"
        >
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="eyebrow text-accent-bright mb-3">
                NEXT // CODE
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-white mb-2">
                See how we made it move.
              </h3>
              <p className="text-on-ink-dim">
                Autonomous paths, sensor fusion, computer vision &mdash; the
                full software story.
              </p>
            </div>
            <Link
              href="/programming"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-bright text-white font-medium rounded-full transition-all whitespace-nowrap"
            >
              Programming page
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function SpecCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="p-4 rounded-md bg-ink-raised ring-1 ring-white/5 transition-colors">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={14} className="text-accent-bright" />
        <span className="font-mono text-[10px] tracking-[0.2em] text-accent-bright">{label}</span>
      </div>
      <p className="font-display text-base text-white">{value}</p>
    </div>
  );
}