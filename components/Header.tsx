"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
  const [atTop, setAtTop] = useState(true);
  const [entered, setEntered] = useState(false);

  const scrollToHero = () => {
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleScroll = () => setAtTop(window.scrollY < 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    if (prefersReduced) {
      setEntered(true);
    } else {
      const handleIntroDone = () => setEntered(true);
      window.addEventListener("hero-intro-done", handleIntroDone, { once: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("hero-intro-done", handleIntroDone);
      };
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoFilter = atTop ? "brightness(0.18)" : undefined;

  return (
    <header
      className="pointer-events-none fixed left-0 right-0 top-4 z-50 px-4 sm:top-5 sm:px-6 lg:px-8"
      style={{
        opacity: entered ? 1 : 0,
        transition: "opacity 0.55s ease",
        pointerEvents: entered ? undefined : "none",
      }}
    >
      <div
        className="pointer-events-auto mx-auto flex w-full max-w-[1520px] items-center justify-between rounded-full px-4 py-3 sm:px-5"
        style={{
          background: atTop
            ? "transparent"
            : "color-mix(in srgb, var(--bg-primary) 68%, transparent)",
          backdropFilter: atTop ? "blur(0px)" : "blur(14px)",
          WebkitBackdropFilter: atTop ? "blur(0px)" : "blur(14px)",
          border: atTop
            ? "1px solid transparent"
            : "1px solid color-mix(in srgb, var(--border-secondary) 70%, transparent)",
          boxShadow: atTop ? "none" : "0 8px 24px -18px rgb(11 11 20 / 0.55)",
          transition:
            "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        <button
          onClick={scrollToHero}
          className="group flex items-center gap-3"
          aria-label="corro - zurück zum Anfang"
        >
          <Image
            src="/corro-bildmarke.svg"
            alt=""
            width={30}
            height={30}
            className="logo-img"
            style={{ height: 30, width: "auto", display: "block", filter: logoFilter }}
          />
          <Image
            src="/corro-schrift.svg"
            alt="corro"
            width={94}
            height={18}
            className="logo-img"
            style={{
              height: 18,
              width: "auto",
              display: "block",
              opacity: 0.9,
              filter: logoFilter,
            }}
          />
        </button>

        <a
          href="#einladung"
          className="rounded-full px-4 py-2 text-xs tracking-widest transition-colors"
          style={{
            color: atTop ? "var(--violet-900)" : "var(--text-tertiary)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            background: atTop
              ? "rgb(46 16 101 / 0.12)"
              : "color-mix(in srgb, var(--color-violet-lilac) 30%, transparent)",
          }}
        >
          Einladung
        </a>
      </div>
    </header>
  );
}
