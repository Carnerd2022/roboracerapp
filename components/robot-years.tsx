import { DepthTunnel, type TunnelShot } from "@/components/depth-tunnel";

/** Oldest first — the tunnel arrives at the current robot. Each links to its
 *  own entry on the robot page. */
const ROBOTS: TunnelShot[] = [
  { src: "/years/power-play.webp", title: "Power Play", meta: "2022–23 / Telescoping lift", href: "/robot#power-play" },
  { src: "/years/centerstage.webp", title: "Centerstage", meta: "2023–24 / Linear slides", href: "/robot#centerstage" },
  { src: "/years/into-the-deep.webp", title: "Into the Deep", meta: "2024–25 / Think Award", href: "/robot#into-the-deep" },
  { src: "/years/decode.webp", title: "DECODE", meta: "2025–26 / Five subsystems", href: "/robot#decode" },
  { src: "/years/lunala.webp", title: "Lunala", meta: "2026–27 / This season", href: "/robot#lunala" },
];

export function RobotYears() {
  return (
    <DepthTunnel
      shots={ROBOTS}
      runway="h-[460vh]"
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
