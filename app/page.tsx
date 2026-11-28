import { F1BuildBackground } from "@/components/f1-build-background";
import { Hero } from "@/components/hero";
import { MarqueeBand } from "@/components/marquee-band";
import { ServicesBanner } from "@/components/services-banner";
import { RobotHighlight } from "@/components/robot-highlight";
import { BuildDeck } from "@/components/build-deck";
import { WhatIsFTC } from "@/components/what-is-ftc";
import { StatsDashboard } from "@/components/stats-dashboard";
import { SponsorsCarousel } from "@/components/sponsors-carousel";
import { CTASection } from "@/components/cta-section";

const IDENTITY = [
  "FTC Team 16481",
  "Dublin, California",
  "Since 2019",
  "Student-run",
];

// Every one of these is a real award from the Awards page.
const HONOURS = [
  "Inspire Award · 2nd",
  "Finalist Alliance Captain",
  "Connect Award",
  "Control Award",
  "Sustainability Award · 3rd",
  "Think Award",
];

export default function Home() {
  return (
    <>
      <F1BuildBackground />
      <Hero />
      <MarqueeBand items={IDENTITY} baseVelocity={1.5} />
      <RobotHighlight />
      <BuildDeck />
      <MarqueeBand items={HONOURS} baseVelocity={-1.2} />
      <WhatIsFTC />
      <StatsDashboard />
      <ServicesBanner />
      <SponsorsCarousel />
      <CTASection />
      {/* Reveal zone: transparent breathing room so the finished F1 build is
          fully visible between the CTAs and the footer. */}
      <div className="h-[85vh] w-full" aria-hidden="true" />
    </>
  );
}
