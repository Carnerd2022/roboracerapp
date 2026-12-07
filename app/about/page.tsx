import { PageHeading } from "@/components/page-heading";
import Image from "next/image";
import Link from "next/link";
import { mechanicalMembers, softwareMembers, mentors, coaches } from "./roster";

const groups = [
  { name: "Mechanical", members: mechanicalMembers },
  { name: "Software", members: softwareMembers },
  { name: "Mentors", members: mentors },
  { name: "Coaches", members: coaches },
];

export const metadata = { title: "Meet the team" };

export default function AboutPage() {
  return (
    <div className="wrap page">
      <PageHeading title="Meet the team">
        We’re RoboRacers, a community team of high school students from Dublin, California. We’ve
        competed in FIRST Tech Challenge since 2019.
      </PageHeading>
      <div id="story" className="grid items-center gap-10 pb-16 md:grid-cols-2">
        <Image
          src="/team/team-pic.png"
          alt="RoboRacers in the workshop"
          width={1952}
          height={1458}
          sizes="(min-width:768px) 44vw,88vw"
        />
        <div id="mission">
          <h2>In the workshop</h2>
          <p className="lead">
            Our mechanical team designs parts in Onshape and makes them in our shop. Our software team
            writes Java code for the robots and tests it on the field.
          </p>
          <p className="mt-5">
            With support from our coaches, mentors and the RISE Foundation, we also teach free workshops
            and help younger teams build their first robots.
          </p>
          <Link href="/contact?reason=join" className="more">
            Ask about joining
          </Link>
        </div>
      </div>
      <section>
        <h2>What is FIRST Tech Challenge?</h2>
        <p className="lead">
          Each year, FIRST releases a new game. Teams build robots to play in pairs against another
          alliance. For the first 30 seconds, our robot follows code we wrote before the match. Then our
          drivers take over for two minutes.
        </p>
        <Link href="/robot" className="more">
          See our robots
        </Link>
      </section>
      <nav aria-label="Team groups" className="team-nav">
        {groups.map(({ name }) => (
          <a key={name} className="hover:text-[#b08aff]" href={`#${name.toLowerCase()}`}>
            {name}
          </a>
        ))}
      </nav>
      {groups.map(({ name, members }) => (
        <section className="roster" key={name} id={name.toLowerCase()}>
          <h2>{name}</h2>
          <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {members.map((member) => (
              <li key={member.name}>
                <div className="team-portrait relative grid aspect-[4/5] place-items-center overflow-hidden text-6xl font-bold text-[#b597ff]">
                  {member.image ? (
                    <Image
                      src={member.image}
                      fill
                      sizes="(max-width:640px) 44vw, 24vw"
                      alt=""
                      className="object-contain object-bottom"
                    />
                  ) : (
                    <span className="text-sm font-medium text-white/60">Photo unavailable</span>
                  )}
                </div>
                <h3 className="mt-3 text-lg">{member.name}</h3>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
