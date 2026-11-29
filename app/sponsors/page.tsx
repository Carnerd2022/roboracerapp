"use client";

import Link from "next/link";
import Image from "next/image";
import { Handshake, Heart, Sparkles, ArrowRight } from "lucide-react";
import { sponsors } from "@/lib/sponsors";

export default function SponsorsPage() {
  return (
    <div className="relative min-h-screen pt-32 pb-24">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-8">
          <span className="eyebrow text-accent-bright">
            Sponsors // Pit Crew
          </span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Powered by the
          <span className="block text-accent-bright">people who believe.</span>
        </h1>

        <p className="text-lg lg:text-xl text-on-ink-dim max-w-3xl leading-relaxed mb-16">
          Every championship robot is built by a great pit crew. Ours is 17 companies strong - from Fortune 500 tech leaders to specialized manufacturers, all helping us build, code, and compete at our highest level. Funding is coordinated through our nonprofit, RISE Foundation.
        </p>

        <div className="mb-32">
          <div className="mb-8">
            <span className="eyebrow text-accent-bright">
              The Full Grid
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-12">
            17 partners. One mission.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {sponsors.map((sponsor) => {
              const inner = (
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
              );
              const tileClass =
                "relative h-[140px] rounded-xl ring-1 ring-white/5 bg-white flex items-center justify-center p-6 transition-all";
              return sponsor.url ? (
                <a
                  key={sponsor.name}
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${sponsor.name}`}
                  className={tileClass}
                >
                  {inner}
                </a>
              ) : (
                <div key={sponsor.name} className={tileClass}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-32">
          <div className="mb-8">
            <Sparkles size={16} className="text-accent-bright" />
            <span className="eyebrow text-accent-bright">
              Why Sponsor
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
            What you get back.
          </h2>
          <p className="text-lg text-on-ink-dim max-w-2xl mb-12">
            Sponsoring RoboRacers isn&apos;t charity. It&apos;s an investment in the next generation of engineers you&apos;ll one day hire.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-lg bg-ink-raised ring-1 ring-white/5">
              <div className="font-mono text-[10px] text-on-ink-dim mb-2">01</div>
              <h3 className="font-display text-xl text-white mb-3">Direct ROI on STEM</h3>
              <p className="text-on-ink-dim text-sm leading-relaxed">
                Every dollar fuels engineering education for high schoolers who go on to become coders, designers, and engineers at companies just like yours.
              </p>
            </div>
            <div className="p-7 rounded-lg bg-ink-raised ring-1 ring-white/5">
              <div className="font-mono text-[10px] text-on-ink-dim mb-2">02</div>
              <h3 className="font-display text-xl text-white mb-3">Reach the next generation</h3>
              <p className="text-on-ink-dim text-sm leading-relaxed">
                Logo placement on the robot, on our jerseys, at competition venues, and at the 150+ student events we host every year.
              </p>
            </div>
            <div className="p-7 rounded-lg bg-ink-raised ring-1 ring-white/5">
              <div className="font-mono text-[10px] text-on-ink-dim mb-2">03</div>
              <h3 className="font-display text-xl text-white mb-3">Mentor real engineers</h3>
              <p className="text-on-ink-dim text-sm leading-relaxed">
                Your engineers can mentor our students directly - CAD, controls, computer vision, ML, or whatever your team specializes in.
              </p>
            </div>
            <div className="p-7 rounded-lg bg-ink-raised ring-1 ring-white/5">
              <div className="font-mono text-[10px] text-on-ink-dim mb-2">04</div>
              <h3 className="font-display text-xl text-white mb-3">Be part of our story</h3>
              <p className="text-on-ink-dim text-sm leading-relaxed">
                Featured on our website, social channels, engineering notebook, and every event we host or attend. Visible all season long.
              </p>
            </div>
          </div>
        </div>

        <div className="relative rounded-xl overflow-hidden ring-1 ring-white/5 mb-32">
          <div className="relative p-8 lg:p-12">
            <div className="mb-8">
              <Heart size={18} className="text-accent-bright" />
              <span className="eyebrow text-accent-bright">
                Where the funding goes
              </span>
            </div>
            <h3 className="font-display text-3xl lg:text-4xl font-bold mb-4 max-w-3xl">
              Every dollar fuels a piece of the build.
            </h3>
            <p className="text-on-ink-dim max-w-3xl leading-relaxed mb-8">
              Funds are coordinated through RISE Foundation, the nonprofit that backs our team. Every contribution goes directly into the robot, the team, and our outreach programs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-lg bg-black/50 ring-1 ring-white/5">
                <p className="font-mono text-[10px] text-accent-bright mb-2">01 / IMPACT</p>
                <p className="font-display text-lg text-white mb-2">Robot parts</p>
                <p className="text-on-ink-dim text-sm">Motors, gears, custom-printed parts, electronics, sensors.</p>
              </div>
              <div className="p-5 rounded-lg bg-black/50 ring-1 ring-white/5">
                <p className="font-mono text-[10px] text-accent-bright mb-2">02 / IMPACT</p>
                <p className="font-display text-lg text-white mb-2">Software & equipment</p>
                <p className="text-on-ink-dim text-sm">Limelight cameras, depth sensors, Pinpoint computers, dev tools.</p>
              </div>
              <div className="p-5 rounded-lg bg-black/50 ring-1 ring-white/5">
                <p className="font-mono text-[10px] text-accent-bright mb-2">03 / IMPACT</p>
                <p className="font-display text-lg text-white mb-2">Travel & competition</p>
                <p className="text-on-ink-dim text-sm">Entry fees, transportation, meals, lodging for regionals + championships.</p>
              </div>
              <div className="p-5 rounded-lg bg-black/50 ring-1 ring-white/5">
                <p className="font-mono text-[10px] text-accent-bright mb-2">04 / IMPACT</p>
                <p className="font-display text-lg text-white mb-2">Outreach programs</p>
                <p className="text-on-ink-dim text-sm">Curriculum kits, donated equipment for SEWA, neurodiverse robotics partnerships, and Roboreach International.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative rounded-xl overflow-hidden border border-accent/50 bg-ink-raised to-purple-950">
          <div className="relative p-10 lg:p-14 text-center">
            <Handshake size={32} className="text-white mx-auto mb-4" />
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Join the pit crew.
            </h3>
            <p className="text-purple-100/90 text-lg max-w-2xl mx-auto mb-10">
              Help us build the next robot, mentor more students, and put RISE Foundation&apos;s mission on more stages.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-purple-900 hover:bg-purple-50 font-medium rounded-md transition-all"
              >
                Contact our team
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}