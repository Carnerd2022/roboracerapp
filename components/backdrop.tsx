"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./hero.module.css";

const photos = [
  { src: "/team/team-pic.png", alt: "RoboRacers with two competition robots" },
  { src: "/tunnel/04.webp", alt: "Students assembling a robot" },
  { src: "/tunnel/03.webp", alt: "Wiring the robot in the workshop" },
  { src: "/tunnel/02.webp", alt: "Close-up of the purple robot chassis" },
];

export function Backdrop() {
  const container = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [requested, request] = useState(0);
  const [{ active, previous }, show] = useState({ active: 0, previous: -1 });

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (container.current) observer.observe(container.current);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || requested !== active) return;
    const timer = window.setTimeout(() => request((active + 1) % photos.length), 6500);
    return () => window.clearTimeout(timer);
  }, [playing, visible, active, requested]);

  return (
    <div ref={container} className={styles.slideshow} role="group" aria-label="Team photos">
      <div className={styles.photos}>
        {photos.map(({ src, alt }, i) => {
          if (i !== requested && i !== active && i !== previous) return null;
          const layer = i === active ? "active" : i === previous ? "previous" : "loading";
          return (
            <Image
              key={src}
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 850px) 88vw, 47vw"
              loading="eager"
              fetchPriority={i === 0 ? "high" : "auto"}
              aria-hidden={i !== active}
              data-layer={layer}
              className={styles.photo}
              onLoad={() => {
                if (i === requested && i !== active) show({ active: i, previous: active });
              }}
              onError={() => {
                request(active);
                setPlaying(false);
              }}
            />
          );
        })}
      </div>
      <div className={styles.pager}>
        <button
          onClick={() => {
            setPlaying(!playing);
            request(active);
          }}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
        {photos.map(({ src, alt }, i) => (
          <button
            key={src}
            className={styles.indicator}
            aria-label={`Show photo ${i + 1}: ${alt}`}
            aria-pressed={active === i}
            onClick={() => {
              setPlaying(false);
              if (i === previous) show({ active: i, previous: active });
              request(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
