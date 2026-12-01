import { Hero } from "@/components/hero";
import { IntroCurtain } from "@/components/intro-curtain";
import { MarqueeBand } from "@/components/marquee-band";
import { ServicesBanner } from "@/components/services-banner";
import { BuildTunnel } from "@/components/build-tunnel";
import { WhatIsFTC } from "@/components/what-is-ftc";
import { StatsDashboard } from "@/components/stats-dashboard";
import { SponsorsCarousel } from "@/components/sponsors-carousel";
import { RobotYears } from "@/components/robot-years";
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
      <IntroCurtain />
      <Hero />
      <MarqueeBand items={IDENTITY} baseVelocity={1.5} />
      <BuildTunnel />
      <MarqueeBand items={HONOURS} baseVelocity={-1.2} />
      <WhatIsFTC />
      <StatsDashboard />
      <ServicesBanner />
      <RobotYears />
      <SponsorsCarousel />
      <CTASection />
    </>
  );
}
