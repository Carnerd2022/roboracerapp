import Link from "next/link";
import Image from "next/image";
import { sponsors, tiers, type Sponsor, type TierId } from "@/lib/sponsors";

type Slot =
  | { kind: "sponsor"; sponsor: Sponsor; tier: TierId; tierName: string; first: boolean }
  | { kind: "open"; tier: TierId; tierName: string; amount: string; first: boolean };

/** Flattens the tiers into one ordered starting grid, pole first. */
function buildGrid(): Slot[] {
  const slots: Slot[] = [];
  for (const tier of tiers) {
    const inTier = sponsors.filter((s) => s.tier === tier.id);
    inTier.forEach((sponsor, i) =>
      slots.push({
        kind: "sponsor",
        sponsor,
        tier: tier.id,
        tierName: tier.name,
        first: i === 0,
      })
    );
    for (let i = 0; i < (tier.openSlots ?? 0); i++) {
      slots.push({
        kind: "open",
        tier: tier.id,
        tierName: tier.name,
        amount: tier.amount,
        first: inTier.length === 0 && i === 0,
      });
    }
  }
  return slots;
}

export function SponsorGrid() {
  const slots = buildGrid();

  return (
    <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 asphalt">
      {/* Start line across the front of the grid — the one piece of paint that
          isn't a box. No centre line: the boxes are the grid. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-7 h-[3px] bg-white/55"
      />

      <ol className="relative grid grid-cols-2 gap-x-5 sm:gap-x-8 lg:gap-x-14 gap-y-0 px-5 sm:px-8 lg:px-14 pt-16 pb-16">
        {slots.map((slot, i) => {
          const position = i + 1;
          // Every other box sits half a length back, the way a real grid staggers.
          const stagger = i % 2 === 1 ? "mt-16 lg:mt-24" : "";

          return (
            <li key={`${slot.kind}-${i}`} className={`${stagger} mb-8 lg:mb-12`}>
              <div className="flex items-baseline justify-between gap-3 mb-2.5">
                <span className="font-display font-bold text-lg lg:text-2xl text-white/40 tabular-nums tracking-tight">
                  {position}
                </span>
                {slot.first && (
                  <span className="eyebrow text-accent-bright text-right">
                    {slot.tierName}
                  </span>
                )}
              </div>

              {/* One solid painted box per slot, logo inside it. */}
              {slot.kind === "sponsor" ? (
                <SponsorBox sponsor={slot.sponsor} tier={slot.tier} />
              ) : (
                <OpenBox amount={slot.amount} tier={slot.tier} />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Higher tiers take a longer box, so the pecking order is visible at a glance. */
const BOX_HEIGHT: Record<TierId, string> = {
  pole: "h-[136px] sm:h-[150px] lg:h-[172px]",
  "front-row": "h-[120px] sm:h-[132px] lg:h-[148px]",
  grid: "h-[108px] sm:h-[120px] lg:h-[134px]",
  "pit-crew": "h-[96px] sm:h-[106px] lg:h-[118px]",
};

/** The painted rectangle: solid white rule on all four sides, nothing else. */
const BOX_PAINT =
  "relative block w-full border-[3px] lg:border-[4px] border-white/75 bg-white/[0.02]";

function SponsorBox({ sponsor, tier }: { sponsor: Sponsor; tier: TierId }) {
  const inner = (
    <span className="absolute inset-[9px] lg:inset-[11px] block bg-paper-raised">
      <Image
        src={sponsor.logo}
        alt={sponsor.name}
        fill
        className="object-contain p-4 lg:p-5"
        sizes="(max-width: 768px) 44vw, 30vw"
      />
    </span>
  );
  const cls = `${BOX_PAINT} ${BOX_HEIGHT[tier]} transition-colors hover:border-accent-bright`;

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

function OpenBox({ amount, tier }: { amount: string; tier: TierId }) {
  return (
    <Link
      href="#tiers"
      className={`${BOX_PAINT} ${BOX_HEIGHT[tier]} group grid place-items-center text-center border-dashed border-white/45 hover:border-accent-bright transition-colors`}
    >
      <span className="px-3">
        <span className="block eyebrow text-on-ink-dim group-hover:text-accent-bright transition-colors">
          This could be you
        </span>
        <span className="block eyebrow text-on-ink-dim/60 mt-2 tabular-nums">
          {amount}
        </span>
      </span>
    </Link>
  );
}
