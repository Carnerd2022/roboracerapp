import { PageHeading } from "@/components/page-heading";
import Link from "next/link";
import { programs } from "./programs";

export const metadata = { title: "Outreach" };

export default function OutreachPage() {
  return (
    <div className="wrap page">
      <PageHeading title="Community outreach">
        We host East Bay League events, mentor seven FIRST teams and teach free robotics workshops.
      </PageHeading>
      {programs.map((group) => (
        <section key={group.heading}>
          <h2 className="mb-6">{group.heading}</h2>
          {group.items.map((item) => (
            <div className="list-row" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </section>
      ))}
      <section>
        <h2>Physics in Motion</h2>
        <p className="lead">
          We built a kit for children ages five and up to explore Newton’s first law. It combines a
          motor, a 3D-printed train and a spring-loaded cam. We use it in ASPIRE, our workshops for
          neurodiverse students and RoboReach International.
        </p>
        <Link className="more" href="/contact?reason=outreach">
          Ask about a workshop
        </Link>
      </section>
    </div>
  );
}
