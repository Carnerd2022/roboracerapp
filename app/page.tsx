import Link from "next/link";
import { Backdrop } from "@/components/backdrop";
import styles from "@/components/hero.module.css";

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.kicker}>FTC 16481 · Dublin, California</p>
        <h1>
          Robo<span>Racers</span>
        </h1>
        <p className={styles.motto}>It’s about the race, not the finish line.</p>
        <p className={styles.intro}>
          We’re a team of high school students. We’ve competed in FIRST Tech Challenge since 2019. We
          design parts in Onshape, cut them in our shop and program our robots in Java. We also host East
          Bay League meets and mentor younger teams through Quantum.
        </p>
        <div className={styles.links}>
          <Link className="more" href="/about">
            Meet the team
          </Link>
          <Link className="more" href="/robot">
            Our robots
          </Link>
        </div>
      </div>
      <Backdrop />
    </section>
  );
}
