import Image from "next/image";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";

export const metadata = { title: "Newsletters" };

export default function NewslettersPage() {
  return (
    <div className="wrap page">
      <PageHeading title="Team newsletters" />
      <section className="grid gap-12 md:grid-cols-2">
        <Image
          src="/team/team-pic.png"
          width={1952}
          height={1458}
          alt="RoboRacers with two competition robots"
          sizes="(min-width:768px) 44vw, 88vw"
        />
        <article>
          <p className="label mb-4">2026–27 · Season update</p>
          <h2>From DECODE to BIOBUZZ</h2>
          <p className="lead">
            At The Play Space #8, we captained the finalist alliance and earned second place for the
            Inspire Award. At the NorCal Regional Championship, our software team took home the Control
            Award.
          </p>
          <p className="mt-5">
            This season we’re back in the shop with Lunala, our BIOBUZZ robot. We designed the frame in
            Onshape and cut it ourselves. Lunala runs on four mecanum wheels, and we write its code in
            Java.
          </p>
          <Link href="/robot/lunala" className="more">
            See Lunala
          </Link>
        </article>
      </section>
    </div>
  );
}
