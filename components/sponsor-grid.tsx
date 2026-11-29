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
                  <span className="font-display font-bold text-xl lg:text-2xl text-white/35 tabular-nums tracking-tight">
                    {position}
                  </span>
                  {slot.first && (
                    <span className="eyebrow text-accent-bright text-right">
                      {slot.tierName}
                    </span>
                  )}
                </div>

                {/* Paint on the tarmac: heavy side lines, a start line across
                    the front, open at the rear — the shape of a real grid box. */}
                <div className="relative border-x-[6px] border-t-[6px] border-white/70 px-2.5 pt-2.5 pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[6px] left-0 h-[6px] w-7 bg-white/70"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[6px] right-0 h-[6px] w-7 bg-white/70"
                  />
                  {slot.kind === "sponsor" ? (
                    <SponsorCar sponsor={slot.sponsor} tier={slot.tier} />
                  ) : (
                    <OpenBox amount={slot.amount} tier={slot.tier} />
                  )}
                  <span aria-hidden="true" className="block h-2.5" />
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
      href="#tiers"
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
