"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/navigation";
import { SocialLinks } from "./social-links";
import styles from "./navbar.module.css";

export function Navbar() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState("");
  const header = useRef<HTMLElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const hovered = useRef("");
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    window.clearTimeout(hideTimer.current);
    hovered.current = "";
    setMobile(false);
    setExpanded("");
  }
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => {
      window.clearTimeout(hideTimer.current);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  return (
    <header
      ref={header}
      className={styles.header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (expanded) {
          header.current?.querySelector<HTMLButtonElement>('nav button[aria-expanded="true"]')?.focus();
          setExpanded("");
        } else if (mobile) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className={styles.bar}>
        <Link href="/" aria-label="RoboRacers home" onClick={close} className={styles.brand}>
          <Image unoptimized src="/icon.png" width={50} height={50} alt="" className={styles.logo} />
          <span className={styles.wordmark}>
            ROBO RACERS<small>FTC 16481</small>
          </span>
        </Link>
        <button
          ref={toggle}
          className={styles.toggle}
          aria-controls="navigation"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setExpanded("");
          }}
          aria-label={mobile ? "Close menu" : "Open menu"}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={mobile ? styles.open : ""}>
          {navigation.map(({ name, href, links }) => {
            const active = path === href || links?.some((link) => link.href === path);
            const open = expanded === name;
            return (
              <div
                key={name}
                className={styles.item}
                onPointerEnter={(e) => {
                  if (!mobile && e.pointerType === "mouse" && links) {
                    window.clearTimeout(hideTimer.current);
                    hovered.current = name;
                    setExpanded(name);
                  }
                }}
                onPointerLeave={(e) => {
                  if (!mobile && e.pointerType === "mouse" && open) {
                    hideTimer.current = window.setTimeout(() => {
                      hovered.current = "";
                      setExpanded("");
                    }, 160);
                  }
                }}
                onBlur={(e) => {
                  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && open)
                    setExpanded("");
                }}
              >
                {links ? (
                  <>
                    <button
                      className={styles.top}
                      data-active={active}
                      aria-controls={`menu-${name}`}
                      aria-expanded={open}
                      onClick={(event) => {
                        window.clearTimeout(hideTimer.current);
                        const firstClick = event.detail > 0 && hovered.current === name;
                        hovered.current = "";
                        setExpanded(open && !firstClick ? "" : name);
                      }}
                    >
                      {name}
                    </button>
                    <div id={`menu-${name}`} className={styles.panel} inert={!open} aria-hidden={!open}>
                      {links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={close}
                          aria-current={link.href === path ? "page" : undefined}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    className={styles.top}
                    data-active={active}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={close}
                  >
                    {name}
                  </Link>
                )}
              </div>
            );
          })}
          <div className={styles.mobileSocial}>
            <SocialLinks />
          </div>
        </nav>
        <div className={styles.tools}>
          <SocialLinks />
          <Link className={styles.support} href="/contact?reason=sponsorship" onClick={close}>
            Sponsor us
          </Link>
        </div>
      </div>
    </header>
  );
}
