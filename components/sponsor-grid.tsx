import Image from "next/image";
import { sponsors } from "@/lib/sponsors";
import styles from "./sponsor-grid.module.css";

export function SponsorGrid() {
  return (
    <ul className={styles.wall}>
      {sponsors.map(({ name, logo, url }) => (
        <li key={name} className={styles.logo}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name}`}>
            <Image src={logo} alt={name} fill unoptimized />
          </a>
        </li>
      ))}
    </ul>
  );
}
