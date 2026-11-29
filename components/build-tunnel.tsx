import { DepthTunnel, type TunnelShot } from "@/components/depth-tunnel";

/**
 * The build, in order. Real photos from the team's own bench and pits,
 * graded to one look in public/tunnel.
 */
const SHOTS: TunnelShot[] = [
  { src: "/tunnel/01.webp", title: "Prototyping", meta: "Chassis / Laser-cut mock-up" },
  { src: "/tunnel/02.webp", title: "Turret + shooter assembly", meta: "Turret / Belt drive" },
  { src: "/tunnel/03.webp", title: "Electrical", meta: "Wiring / REV control system" },
  { src: "/tunnel/04.webp", title: "Fastening & finalizing", meta: "Frame / Bench assembly" },
  { src: "/tunnel/05.webp", title: "Final product", meta: "Lunala / From our CAD" },
];

export function BuildTunnel() {
  return (
    <DepthTunnel
      shots={SHOTS}
      runway="h-[430vh]"
      edgeLabel="Bench → Field · Lunala build"
    />
  );
}
