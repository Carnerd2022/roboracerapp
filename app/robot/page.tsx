import Link from "next/link";
import { robots } from "@/lib/robots";
import { RobotPhoto } from "@/components/robot-photo";

export const metadata = { title: "Our robots" };

export default function RobotPage() {
  return (
    <div className="wrap page">
      <header className="mb-12 max-w-2xl">
        <h1>Our robots</h1>
      </header>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {robots.map((robot, index) => (
          <Link
            key={robot.slug}
            id={robot.slug}
            href={`/robot/${robot.slug}`}
            className={`robot-link ${index === 0 ? "sm:col-span-2 featured-robot" : ""}`}
          >
            <RobotPhoto robot={robot} priority={index === 0} />
            <div className="robot-caption">
              <p className="label">
                {robot.year}
                {index === 0 ? " / Current season" : ""}
              </p>
              <h2>{robot.name}</h2>
              {index === 0 && <p className="mt-3">{robot.description}</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
