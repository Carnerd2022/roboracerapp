import { PageHeading } from "@/components/page-heading";
import Link from "next/link";
import { SponsorGrid } from "@/components/sponsor-grid";

export const metadata = { title: "Sponsors" };

export default function SponsorsPage() {
  return (
    <div className="wrap page">
      <PageHeading title="Our sponsors">
        Our sponsors help cover tools, robot parts, event registration and travel. Their support also
        lets us offer free robotics workshops.
      </PageHeading>
      <SponsorGrid />
      <section id="support" className="mt-16">
        <h2>Sponsor RoboRacers</h2>
        <p className="lead mb-8">
          We work with the RISE Foundation to coordinate donations, materials and corporate matching.
          Tell us how you’d like to help.
        </p>
        <Link className="cta" href="/contact?reason=sponsorship">
          Get in touch
        </Link>
      </section>
    </div>
  );
}
