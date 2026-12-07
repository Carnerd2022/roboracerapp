import { SponsorGrid } from "@/components/sponsor-grid";

export default function SponsorsPage() {
  return (
    <div className="section-ink relative min-h-screen pt-32 pb-24">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <p className="eyebrow text-accent-bright mb-8">Sponsors</p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          The people behind
          <span className="block text-on-ink-dim">the build.</span>
        </h1>
        <section className="mt-16">
          <SponsorGrid />
        </section>
      </div>
    </div>
  );
}
