import { PageHeading } from "@/components/page-heading";
import { CutForm } from "./cut-form";
import { MIN_LABOR_USD, formatUsd } from "@/lib/cut-pricing";
import { siteConfig } from "@/lib/site-config";

export const metadata = { title: "Fabrication services" };

export default function ServicesPage() {
  return (
    <div className="wrap page">
      <PageHeading title="Fabrication services">
        We cut plywood, MDF and 6061 aluminum for other FIRST teams at cost. Bring your own material and
        pay only for machine time and electricity, starting at {formatUsd(MIN_LABOR_USD)} per job.
      </PageHeading>
      <section id="request">
        <CutForm />
        <p className="mt-10">
          Questions about a part? Email{" "}
          <a className="underline" href={`mailto:${siteConfig.social.email}`}>
            {siteConfig.social.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
