import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { sponsors } from "@/lib/sponsors";
import { SponsorTiers } from "@/components/sponsor-tiers";
import { BudgetBreakdown } from "@/components/budget-breakdown";

const pole = sponsors.filter((s) => s.rank === "pole");
const grid = sponsors.filter((s) => s.rank === "grid");

function Tile({
  sponsor,
  large = false,
}: {
  sponsor: (typeof sponsors)[number];
  large?: boolean;
}) {
  const inner = (
    <Image
      src={sponsor.logo}
      alt={sponsor.name}
      fill
      className="object-contain p-6"
      sizes={large ? "(max-width: 768px) 90vw, 32vw" : "(max-width: 768px) 45vw, 22vw"}
    />
  );
  const cls = `relative bg-paper-raised rounded-xl border border-white/10 transition-colors hover:border-accent/50 ${
    large ? "h-[200px]" : "h-[132px]"
  }`;

  return sponsor.url ? (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${sponsor.name}`}
      className={cls}
    >
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function SponsorsPage() {
  return (
    <div className="section-ink relative min-h-screen pt-32 pb-24">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <p className="eyebrow text-accent-bright mb-8">Sponsors</p>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Nobody builds a robot
          <span className="block text-on-ink-dim">on their own.</span>
        </h1>

        <p className="measure text-lg lg:text-xl text-on-ink-dim leading-relaxed mb-24">
          {sponsors.length} companies and foundations back this team — from
          Fortune 500 engineering groups to the shops that cut our parts.
          Funding is coordinated through our nonprofit, RISE Foundation.
        </p>

        {/* Ranked: the largest backers first, at size */}
        <section className="mb-28">
          <p className="eyebrow text-accent-bright mb-6">Pole position</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-10">
            Our largest backers.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pole.map((s) => (
              <Tile key={s.name} sponsor={s} large />
            ))}
          </div>
        </section>

        <section className="mb-32">
          <p className="eyebrow text-accent-bright mb-6">The grid</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-10">
            And {grid.length} more behind them.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {grid.map((s) => (
              <Tile key={s.name} sponsor={s} />
            ))}
          </div>
        </section>

        {/* Where the money actually goes */}
        <section className="mb-32">
          <p className="eyebrow text-accent-bright mb-6">Where it goes</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
            A season costs about $28,000.
          </h2>
          <p className="measure text-lg text-on-ink-dim leading-relaxed mb-12">
            Here is the whole of it. Pick any line to see what sits behind the
            number.
          </p>
          <BudgetBreakdown />
        </section>

        {/* Pick a tier */}
        <section className="mb-32">
          <p className="eyebrow text-accent-bright mb-6">Back the team</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
            Pick your place on the grid.
          </h2>
          <p className="measure text-lg text-on-ink-dim leading-relaxed mb-12">
            Every tier puts your name on the robot or in the pit. Contributions
            run through RISE Foundation, so they are tax deductible.
          </p>
          <SponsorTiers />
        </section>

        <section className="rounded-2xl ring-1 ring-white/10 bg-ink-raised p-10 lg:p-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 max-w-2xl">
            Not sure where you fit?
          </h2>
          <p className="text-on-ink-dim text-lg max-w-2xl mb-9 leading-relaxed">
            Parts, machine time, mentoring and shop access are worth as much to
            us as a cheque. Tell us what you have and we will find the fit.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-bright text-white font-medium rounded-full transition-colors"
          >
            Talk to the team
            <ArrowRight
              size={17}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </section>
      </div>
    </div>
  );
}
