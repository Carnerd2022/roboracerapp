import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sponsors } from "@/lib/sponsors";
import { SponsorGrid } from "@/components/sponsor-grid";
import { SponsorTiers } from "@/components/sponsor-tiers";
import { BudgetBreakdown } from "@/components/budget-breakdown";



export default function SponsorsPage() {
  return (
    <div className="section-ink relative min-h-screen pt-32 pb-24">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <p className="eyebrow text-accent-bright mb-8">Sponsors</p>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Nobody builds a robot
          <span className="block text-on-ink-dim">on their own.</span>
        </h1>

        <p className="measure text-lg lg:text-xl text-on-ink-dim leading-relaxed mb-16">
          {sponsors.length} companies and foundations back this team — from
          Fortune 500 engineering groups to the shops that cut our parts.
          Funding is coordinated through our nonprofit, RISE Foundation.
        </p>

        {/* The number everything else on this page is about */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-10 border-y border-line-ink py-10 mb-28">
          <div className="col-span-2">
            <dd className="font-display font-bold leading-none text-[2.75rem] sm:text-6xl lg:text-7xl text-accent-bright tabular-nums">
              $28,000
            </dd>
            <dt className="eyebrow text-on-ink-dim mt-3">What a season costs</dt>
          </div>
          <div>
            <dd className="font-display font-bold leading-none text-3xl sm:text-4xl lg:text-5xl tabular-nums">
              {sponsors.length}
            </dd>
            <dt className="eyebrow text-on-ink-dim mt-3">Backers this year</dt>
          </div>
          <div>
            <dd className="font-display font-bold leading-none text-3xl sm:text-4xl lg:text-5xl tabular-nums">
              $50
            </dd>
            <dt className="eyebrow text-on-ink-dim mt-3">Lowest tier</dt>
          </div>
        </dl>

        {/* The starting grid */}
        <section className="mb-32">
          <div className="flex items-baseline justify-between gap-6 mb-8">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              The starting grid.
            </h2>
            <span className="eyebrow text-on-ink-dim shrink-0">
              Pole first
            </span>
          </div>
          <SponsorGrid />
        </section>

        {/* Where the money actually goes */}
        <section className="mb-32 mt-32">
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
        <section id="tiers" className="mb-32 scroll-mt-28">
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
