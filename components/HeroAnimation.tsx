"use client";

import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CircleGraph from "@/components/CircleGraph";

const PROFILES = [
  {
    id: 0,
    name: "Sophie",
    age: 27,
    distance: "3 km",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    tags: ["Yoga", "Reisen", "Bücher"],
  },
  {
    id: 1,
    name: "Laura",
    age: 24,
    distance: "8 km",
    photo:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    tags: ["Kunst", "Kaffee"],
  },
  {
    id: 2,
    name: "Luca",
    age: 29,
    distance: "5 km",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    tags: ["Musik", "Sport"],
  },
] as const;

type Profile = (typeof PROFILES)[number];
type Phase = "profiles" | "transition" | "circles";
const DIRS = ["left", "right", "left"] as const;

const CARD_STYLE = [
  { rotate: -4.5, x: 0 },
  { rotate:  2.5, x: 6 },
  { rotate: -1.8, x: -5 },
] as const;

function CardFace({ profile }: { profile: Profile }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "22px",
        overflow: "hidden",
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.06) 0%, transparent 35%, rgba(0,0,0,0.65) 100%), url(${profile.photo})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        boxShadow:
          "0 32px 80px rgba(0,0,0,0.28), 0 8px 24px rgba(0,0,0,0.14), inset 0 0 0 1px rgba(255,255,255,0.12)",
        position: "relative",
      }}
    >
      <div style={{ padding: "1.25rem 1.25rem 0" }}>
        <span
          style={{
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            borderRadius: "999px",
            padding: "0.3rem 0.8rem",
            fontSize: "0.75rem",
            color: "rgba(255,255,255,0.95)",
            letterSpacing: "0.04em",
          }}
        >
          {profile.distance} entfernt
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "1.5rem",
        }}
      >
        <p
          style={{
            color: "#fff",
            fontSize: "1.75rem",
            fontWeight: 600,
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
          }}
        >
          {profile.name}, {profile.age}
        </p>
        <div
          style={{
            marginTop: "0.5rem",
            display: "flex",
            gap: "0.375rem",
            flexWrap: "wrap",
          }}
        >
          {profile.tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: "rgba(255,255,255,0.18)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                borderRadius: "999px",
                padding: "0.22rem 0.65rem",
                fontSize: "0.75rem",
                color: "rgba(255,255,255,0.95)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroAnimation() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("profiles");
  const [topIdx, setTopIdx] = useState(0);
  const exitDirRef = useRef<"left" | "right">("left");

  // Auto-swipe cards in profiles phase
  useEffect(() => {
    if (phase !== "profiles" || prefersReduced) return;
    if (topIdx >= PROFILES.length) return;

    const t = setTimeout(() => {
      exitDirRef.current = DIRS[topIdx % DIRS.length];
      setTopIdx((i) => i + 1);
    }, 3200);

    return () => clearTimeout(t);
  }, [topIdx, phase, prefersReduced]);

  // After last card exits → brief pause → transition phase
  useEffect(() => {
    if (phase !== "profiles" || topIdx < PROFILES.length) return;
    const t = setTimeout(() => setPhase("transition"), 600);
    return () => clearTimeout(t);
  }, [topIdx, phase]);

  // Transition → circles
  useEffect(() => {
    if (phase !== "transition") return;
    const t = setTimeout(() => setPhase("circles"), 2200);
    return () => clearTimeout(t);
  }, [phase]);

  // Circles → loop back to profiles
  useEffect(() => {
    if (phase !== "circles") return;
    const t = setTimeout(() => {
      setTopIdx(0);
      setPhase("profiles");
    }, 6800);
    return () => clearTimeout(t);
  }, [phase]);

  if (prefersReduced) {
    return (
      <div className="flex h-full w-full items-center justify-center opacity-60">
        <CardFace profile={PROFILES[0]} />
      </div>
    );
  }

  const exitX = exitDirRef.current === "left" ? -860 : 860;
  const exitRotate = exitDirRef.current === "left" ? -22 : 22;
  const currentProfile = phase === "profiles" ? (PROFILES[topIdx] ?? null) : null;
  const backCards = phase === "profiles" ? Array.from(PROFILES).slice(topIdx + 1, topIdx + 3) : [];

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative" style={{ width: 300, height: 460 }}>
        {/* Back cards */}
        {[...backCards].reverse().map((profile, i) => {
          const depth = backCards.length - i;
          const { rotate, x } = CARD_STYLE[profile.id];
          return (
            <div
              key={profile.id}
              className="absolute inset-0"
              style={{
                transform: `translateX(${x}px) translateY(${depth * 20}px) scale(${1 - depth * 0.055}) rotate(${rotate}deg)`,
                zIndex: 10 - depth,
                transition: "transform 0.42s cubic-bezier(0,0,0.2,1)",
                willChange: "transform",
              }}
            >
              <CardFace profile={profile} />
            </div>
          );
        })}

        {/* Top card */}
        <AnimatePresence mode="sync">
          {currentProfile && (
            <motion.div
              key={currentProfile.id}
              className="absolute inset-0"
              style={{ zIndex: 10 }}
              initial={{
                scale: 0.95,
                y: 20,
                x: CARD_STYLE[currentProfile.id].x,
                rotate: CARD_STYLE[currentProfile.id].rotate,
                opacity: 1,
              }}
              animate={{
                scale: 1,
                y: 0,
                x: CARD_STYLE[currentProfile.id].x,
                rotate: CARD_STYLE[currentProfile.id].rotate,
                opacity: 1,
                transition: { duration: 0.38, ease: [0, 0, 0.2, 1] },
              }}
              exit={{
                x: exitX,
                rotate: exitRotate + CARD_STYLE[currentProfile.id].rotate,
                opacity: 0,
                transition: { duration: 0.46, ease: [0.4, 0, 1, 1] },
              }}
            >
              <CardFace profile={currentProfile} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Transition text */}
        <AnimatePresence>
          {phase === "transition" && (
            <motion.div
              key="transition"
              className="absolute inset-0 flex items-center justify-center"
              style={{ zIndex: 20 }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.55, ease: [0, 0, 0.2, 1] }}
            >
              <p
                style={{
                  fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                  fontWeight: 500,
                  color: "var(--violet-950)",
                  textAlign: "center",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.25,
                }}
              >
                ... reicht nicht.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Circles phase — fills the full right-column container */}
      <AnimatePresence>
        {phase === "circles" && (
          <motion.div
            key="circles"
            className="absolute inset-0 flex items-center justify-center"
            style={{ zIndex: 20, padding: "4rem 3rem" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <CircleGraph theme="light" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
