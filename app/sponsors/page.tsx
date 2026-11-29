import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { sponsors, sponsorsInTier, tiers, type Sponsor } from "@/lib/sponsors";
import { SponsorTiers } from "@/components/sponsor-tiers";
import { BudgetBreakdown } from "@/components/budget-breakdown";

/** Higher tiers get bigger tiles, so the grid reads as a ranking. */
const TILE_HEIGHT: Record<string, string> = {
  pole: "h-[200px]",
  "front-row": "h-[164px]",
  grid: "h-[150px]",
  "pit-crew": "h-[124px]",
};

const TILE_COLS: Record<string, string> = {
  pole: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  "front-row": "grid-cols-2 lg:grid-cols-4",
  grid: "grid-cols-2 lg:grid-cols-4",
  "pit-crew": "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
};

function Tile({ sponsor, height }: { sponsor: Sponsor; height: string }) {
  const inner = (
    <Image
      src={sponsor.logo}
      alt={sponsor.name}
      fill
      className="object-contain p-6"
      sizes="(max-width: 768px) 45vw, 22vw"
    />
  );
  const cls = `relative bg-paper-raised rounded-xl border border-white/10 transition-colors hover:border-accent/50 ${height}`;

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

/** An unfilled place in a tier. */
function OpenSlot({ height }: { height: string }) {
  return (
    <Link
      href="/contact"
      className={`group relative rounded-xl border border-dashed border-white/15 hover:border-accent/60 grid place-items-center text-center transition-colors ${height}`}
    >
      <span className="px-4">
        <span className="block eyebrow text-on-ink-dim group-hover:text-accent-bright transition-colors">
          This could be you
        </span>
      </span>
    </Link>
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

        {/* The grid, ranked by tier */}
        {tiers.map((tier) => {
          const inTier = sponsorsInTier(tier.id);
          const open = tier.openSlots ?? 0;
          if (inTier.length === 0 && open === 0) return null;
          const height = TILE_HEIGHT[tier.id];

          return (
            <section key={tier.id} className="mb-24">
              <div className="flex items-baseline justify-between gap-6 border-t border-line-ink pt-6 mb-8">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl">
                  {tier.name}
                </h2>
                <span className="eyebrow text-accent-bright tabular-nums shrink-0">
                  {tier.amount}
                </span>
              </div>

              <div className={`grid ${TILE_COLS[tier.id]} gap-4`}>
                {inTier.map((s) => (
                  <Tile key={s.name} sponsor={s} height={height} />
                ))}
                {Array.from({ length: open }, (_, i) => (
                  <OpenSlot key={`open-${tier.id}-${i}`} height={height} />
                ))}
              </div>
            </section>
          );
        })}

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
