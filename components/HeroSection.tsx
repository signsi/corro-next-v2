"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import HeroAnimation from "@/components/HeroAnimation";

const LINE2 = ["nicht", "Profile."];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      window.dispatchEvent(new CustomEvent("hero-intro-done"));
      return;
    }

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll<HTMLElement>(".hw") ?? [];

      gsap
        .timeline()
        .from([...words], {
          opacity: 0,
          y: 60,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
        })
        .from(
          leadRef.current,
          { opacity: 0, y: 28, duration: 0.65, ease: "power2.out" },
          "-=0.35",
        )
        .from(
          buttonsRef.current,
          { opacity: 0, y: 20, duration: 0.5, ease: "power2.out" },
          "-=0.3",
        )
        .from(
          animationRef.current,
          { opacity: 0, duration: 0.9, ease: "power2.out" },
          "-=0.2",
        )
        .call(() => window.dispatchEvent(new CustomEvent("hero-intro-done")), [], "+=0.15");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#c4b5fd" }}
    >
      {/* Text — left column, z above cards at rest but cards overlay during swipe */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-8 pb-14 pt-28 sm:px-12 lg:px-20">
        <div className="flex flex-col gap-10 lg:max-w-[72%]">
          <h1
            ref={headlineRef}
            style={{
              fontSize: "clamp(2.8rem, 5.8vw, 5.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              fontWeight: 400,
              color: "var(--violet-950)",
            }}
          >
            <span style={{ display: "block" }}>
              {["Lerne", "Menschen"].map((word, i) => (
                <span
                  key={i}
                  className="hw"
                  style={{ display: "inline-block", marginRight: "0.28em" }}
                >
                  {word}
                </span>
              ))}
              {/* kennen + – stay together on the same line */}
              <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                <span className="hw" style={{ display: "inline-block", marginRight: "0.28em" }}>kennen</span>
                <span className="hw" style={{ display: "inline-block" }}>–</span>
              </span>
            </span>
            <span style={{ display: "block", color: "var(--violet-800)" }}>
              {LINE2.map((word, i) => (
                <span
                  key={i}
                  className="hw"
                  style={{
                    display: "inline-block",
                    marginRight: i === 0 ? "0.28em" : 0,
                  }}
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>

          <div className="flex flex-col gap-8">
            <p
              ref={leadRef}
              style={{
                fontSize: "clamp(1.125rem, 1.65vw, 1.375rem)",
                color: "var(--violet-800)",
                lineHeight: 1.65,
                maxWidth: "40ch",
              }}
            >
              Die meisten wichtigen Begegnungen passieren nicht durch Suchen –
              sondern durch Menschen, die dich verstehen.
            </p>

            <div ref={buttonsRef} className="flex items-center gap-6">
              <a
                href="#einladung"
                className="inline-flex items-center rounded-full px-9 py-4 font-medium transition-opacity hover:opacity-80"
                style={{
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                  background: "var(--violet-950)",
                  color: "#ffffff",
                }}
              >
                Einladung erhalten
              </a>
              <span
                style={{
                  fontSize: "0.9375rem",
                  color: "var(--violet-700)",
                  letterSpacing: "0.05em",
                }}
              >
                Nur über Einladung
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Cards — absolute right half, above everything during swipe */}
      <div
        ref={animationRef}
        className="absolute inset-y-0 right-0 hidden items-center justify-center lg:flex"
        style={{ width: "50%", zIndex: 20 }}
        aria-hidden="true"
      >
        <HeroAnimation />
      </div>
    </section>
  );
}
