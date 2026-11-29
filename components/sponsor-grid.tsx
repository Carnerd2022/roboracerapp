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
    <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 bg-[linear-gradient(180deg,#1a1726_0%,#141220_55%,#100e1a_100%)]">
      {/* painted centre line running down the grid */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.65) 0 34px, transparent 34px 72px)",
        }}
      />
      {/* track edges */}
      <div aria-hidden="true" className="absolute left-4 lg:left-8 top-0 bottom-0 w-px bg-white/15" />
      <div aria-hidden="true" className="absolute right-4 lg:right-8 top-0 bottom-0 w-px bg-white/15" />

      <ol className="relative grid grid-cols-2 gap-x-6 lg:gap-x-16 px-8 lg:px-16 pt-14 pb-20">
        {slots.map((slot, i) => {
          const position = i + 1;
          // Every other box sits half a length back, the way a real grid staggers.
          const stagger = i % 2 === 1 ? "mt-20 lg:mt-28" : "";

          return (
            <li key={`${slot.kind}-${i}`} className={stagger}>
              <div className="relative">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="font-display text-lg lg:text-xl text-white/45 tabular-nums">
                    P{position}
                  </span>
                  {slot.first && (
                    <span className="eyebrow text-accent-bright text-right">
                      {slot.tierName}
                    </span>
                  )}
                </div>

                {/* the painted box on the tarmac */}
                <div className="border-2 border-white/55 p-2 lg:p-2.5">
                  {slot.kind === "sponsor" ? (
                    <SponsorCar sponsor={slot.sponsor} tier={slot.tier} />
                  ) : (
                    <OpenBox amount={slot.amount} tier={slot.tier} />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Higher tiers take a longer box, so the pecking order is visible at a glance. */
const BOX_HEIGHT: Record<TierId, string> = {
  pole: "h-[150px] lg:h-[170px]",
  "front-row": "h-[130px] lg:h-[146px]",
  grid: "h-[118px] lg:h-[132px]",
  "pit-crew": "h-[104px] lg:h-[116px]",
};

function SponsorCar({ sponsor, tier }: { sponsor: Sponsor; tier: TierId }) {
  const inner = (
    <Image
      src={sponsor.logo}
      alt={sponsor.name}
      fill
      className="object-contain p-5"
      sizes="(max-width: 768px) 42vw, 30vw"
    />
  );
  const cls = `relative block w-full bg-paper-raised ${BOX_HEIGHT[tier]} transition-opacity hover:opacity-90`;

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
      href="/contact"
      className={`group grid place-items-center w-full text-center bg-white/[0.03] hover:bg-white/[0.06] transition-colors ${BOX_HEIGHT[tier]}`}
    >
      <span className="px-4">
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
