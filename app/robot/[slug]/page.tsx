import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { robots } from "@/lib/robots";
import { RobotPhoto } from "@/components/robot-photo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return robots.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const robot = robots.find((item) => item.slug === slug);
  if (!robot) return {};
  return { title: `${robot.name} (${robot.year})`, description: robot.description };
}

export default async function RobotDetailPage({ params }: Props) {
  const { slug } = await params;
  const robot = robots.find((item) => item.slug === slug);
  if (!robot) notFound();

  return (
    <div className="wrap page">
      <Link href="/robot" className="text-sm font-semibold text-[var(--purple)] hover:underline">
        All robots
      </Link>
      <header className="mt-8 mb-10">
        <p className="label mb-4">
          {robot.game.toLowerCase() === robot.name.toLowerCase()
            ? robot.year
            : `${robot.game} · ${robot.year}`}
        </p>
        <h1>{robot.name}</h1>
      </header>
      <figure>
        <RobotPhoto robot={robot} priority />
      </figure>
      <section className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2>About the robot</h2>
          <p className="lead">{robot.description}</p>
        </div>
        {robot.specs && (
          <dl className="divide-y divide-white/15">
            {robot.specs.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-5 py-4">
                <dt className="text-[var(--muted)]">{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>
      <section>
        <h2>More robots</h2>
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {robots
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <Link key={item.slug} href={`/robot/${item.slug}`} className="robot-link">
                <RobotPhoto robot={item} />
                <p className="mt-3 text-sm text-[var(--muted)]">{item.year}</p>
                <h3 className="mt-1">{item.name}</h3>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
