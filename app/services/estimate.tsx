import { estimateQuote, formatUsd, type QuoteInput } from "@/lib/cut-pricing";

export function Estimate({ part }: { part: QuoteInput }) {
  const quote = estimateQuote(part);
  return (
    <aside className="self-start border-t-2 border-[#aa7aff] bg-[#17141e] p-7 md:sticky md:top-28">
      <h2 className="text-2xl">Estimated cost</h2>
      <div aria-live="polite">
        {quote ? (
          <dl className="mt-6 grid grid-cols-[1fr_auto] gap-3 tabular-nums">
            <dt>Labor</dt>
            <dd>{formatUsd(quote.laborUsd)}</dd>
            <dt>Material</dt>
            <dd>{formatUsd(quote.materialUsd)}</dd>
            <dt className="font-bold">Total</dt>
            <dd className="font-bold">{formatUsd(quote.totalUsd)}</dd>
          </dl>
        ) : (
          <p className="mt-4">Check your dimensions and quantity.</p>
        )}
      </div>
      <p className="mt-6 border-t border-white/20 pt-5 text-sm">
        We’ll confirm pricing and timing before cutting. Pick up in Dublin, CA or arrange a handoff at an
        East Bay League event.
      </p>
    </aside>
  );
}
