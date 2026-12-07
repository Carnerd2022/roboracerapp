import Image from "next/image";
import type { Robot } from "@/lib/robots";

export function RobotPhoto({ robot, priority = false }: { robot: Robot; priority?: boolean }) {
  return (
    <div className="robot-photo" data-render={robot.imageKind === "CAD render"}>
      <Image
        src={robot.image}
        alt={`${robot.imageKind} of ${robot.name}`}
        fill
        sizes="(max-width: 768px) 88vw, 48vw"
        preload={priority}
        className="object-contain"
      />
    </div>
  );
}
