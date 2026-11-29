import { DepthTunnel, type TunnelShot } from "@/components/depth-tunnel";

/** Oldest first — the tunnel arrives at the current robot. Each frame links to
 *  its own entry on the robot page. */
const ROBOTS: TunnelShot[] = [
  {
    src: "/years/power-play.webp",
    title: "Power Play",
    meta: "Season 2022–23",
    description:
      "Telescoping lift built for vertical reach and cone scoring. Took Finalist Alliance Captain and the Inspire Award at the East Bay League Tournament.",
    href: "/robot#power-play",
  },
  {
    src: "/years/centerstage.webp",
    title: "Centerstage",
    meta: "Season 2023–24",
    description:
      "Custom linear slides for fast, repeatable pixel stacking, with autonomous routines tuned around cycle time.",
    href: "/robot#centerstage",
  },
  {
    src: "/years/into-the-deep.webp",
    title: "Into the Deep",
    meta: "Season 2024–25",
    description:
      "A scoring arm that handled both samples and specimens. Won the Think Award for our engineering notebook.",
    href: "/robot#into-the-deep",
  },
  {
    src: "/years/decode.webp",
    title: "DECODE",
    meta: "Season 2025–26",
    description:
      "Five custom subsystems — adjustable hood, ball-bearing turret, high-capacity intake and a sub-0.7 second transfer.",
    href: "/robot#decode",
  },
  {
    src: "/years/lunala.webp",
    title: "Lunala",
    meta: "Season 2026–27 · BIOBUZZ",
    description:
      "This season's machine. A turret-mounted shooter on a belt drive, over a laser-cut and machined frame.",
    href: "/robot#lunala",
  },
];

export function RobotYears() {
  return (
    <DepthTunnel
      shots={ROBOTS}
      runway="h-[400vh]"
      edgeLabel="2022 → 2027 · Five seasons"
      header={
        <>
          <p className="eyebrow text-accent-bright mb-5">Every season</p>
          <h2 className="font-display font-bold tracking-[-0.025em] leading-[0.95] text-3xl sm:text-5xl lg:text-6xl max-w-2xl">
            Five robots, five games.
          </h2>
        </>
      }
    />
  );
}
