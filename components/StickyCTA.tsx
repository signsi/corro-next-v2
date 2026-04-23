"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<Element | null>(null);
  const ctaRef = useRef<Element | null>(null);

  useEffect(() => {
    heroRef.current = document.getElementById("hero");
    ctaRef.current = document.getElementById("einladung");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroRef.current && !entry.isIntersecting) {
            setVisible(true);
          }

          if (entry.target === heroRef.current && entry.isIntersecting) {
            setVisible(false);
          }

          if (entry.target === ctaRef.current && entry.isIntersecting) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.1 },
    );

    if (heroRef.current) observer.observe(heroRef.current);
    if (ctaRef.current) observer.observe(ctaRef.current);

    return () => observer.disconnect();
  }, []);

  const scrollToCTA = () => {
    const element = document.getElementById("einladung");
    element?.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
      const input = document.getElementById("email-input");
      input?.focus();
    }, 600);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 left-1/2 z-50"
          style={{ transform: "translateX(-50%)" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
        >
          <button
            onClick={scrollToCTA}
            aria-label="Einladung erhalten - zum Formular springen"
            className="rounded-full bg-violet-primary px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-violet-periwinkle"
            style={{
              boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
              letterSpacing: "0.01em",
            }}
          >
            Einladung erhalten
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}