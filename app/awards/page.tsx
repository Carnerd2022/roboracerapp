import { PageHeading } from "@/components/page-heading";
import { seasons } from "./seasons";

export const metadata = { title: "Awards" };

export default function AwardsPage() {
  return (
    <div className="wrap page">
      <PageHeading title="Awards">
        Selected results from our FTC seasons.{" "}
        <a className="underline" href="https://ftc-events.firstinspires.org/team/16481">
          Full event history
        </a>
      </PageHeading>
      {seasons.map((season) => (
        <section key={season.name}>
          <p className="label mb-3">{season.years}</p>
          <h2 className="mb-6">{season.name}</h2>
          {season.awards.map((item) => (
            <div key={item.award} className="list-row">
              <div>
                <h3>{item.award}</h3>
                {item.placement && <p className="mt-2 text-[#b08aff]">{item.placement}</p>}
              </div>
              <div>
                <strong>{item.event}</strong>
                <p className="mt-2">{item.note}</p>
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
