"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/Reveal";

const FAQS = [
  {
    q: "Was ist corro eigentlich?",
    a: "corro ist ein Netzwerk, das Verbindungen über gemeinsame Bekannte herstellt – nicht über Profile. Menschen in deinem Umfeld kennen dich aus dem echten Leben und bringen dich bewusst mit anderen zusammen, die wirklich passen könnten.",
  },
  {
    q: "Ist das nicht einfach Dating?",
    a: "Nein. corro ist für alle Arten von Verbindungen: Freundschaften, Zusammenarbeiten, echte Begegnungen. Was daraus entsteht, liegt bei dir. Was uns unterscheidet: Es geht nie darum, dich zu präsentieren – sondern darum, dass dich jemand weiterempfiehlt.",
  },
  {
    q: "Macht das nicht ein Algorithmus?",
    a: "Algorithmen optimieren auf Klicks und Engagement. corro setzt auf Menschen als Vermittler – mit echtem Kontext und Verantwortung. Technologie unterstützt diesen Prozess, ersetzt ihn aber nicht.",
  },
  {
    q: "Was passiert mit meinen Daten?",
    a: "corro braucht kein umfangreiches Profil von dir. Das Netzwerk lebt von echten Empfehlungen, nicht von Datenpunkten. Wir sammeln das Minimum, was nötig ist – und verkaufen nichts weiter.",
  },
  {
    q: "Unterscheidet sich das von LinkedIn oder Instagram?",
    a: "Ja, grundlegend. Diese Plattformen sind darauf ausgelegt, dass du dich möglichst gut darstellst und möglichst viele sehen. corro dreht das um: Du wirst sichtbar durch das, was andere über dich wissen – nicht durch das, was du über dich schreibst.",
  },
  {
    q: "Was, wenn ich niemanden kenne, der corro nutzt?",
    a: "corro wächst bewusst langsam – über Einladungen. Das sorgt dafür, dass das Netzwerk von Anfang an aus Menschen besteht, die es ernst nehmen. Wenn du eingeladen wirst, hat jemand konkret an dich gedacht.",
  },
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={0.05 * index}>
      <div
        style={{
          borderTop: "1px solid var(--border-primary)",
        }}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-start justify-between gap-6 text-left"
          style={{
            padding: "1.5rem 0",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
          aria-expanded={open}
        >
          <span
            style={{
              fontSize: "clamp(1rem, 1.4vw, 1.1875rem)",
              fontWeight: 500,
              color: "var(--text-primary)",
              lineHeight: 1.4,
            }}
          >
            {q}
          </span>
          <span
            style={{
              flexShrink: 0,
              width: 22,
              height: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-tertiary)",
              fontSize: "1.25rem",
              fontWeight: 300,
              transition: "transform 0.25s ease",
              transform: open ? "rotate(45deg)" : "rotate(0deg)",
              marginTop: 2,
            }}
          >
            +
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
              style={{ overflow: "hidden" }}
            >
              <p
                style={{
                  paddingBottom: "1.5rem",
                  fontSize: "clamp(1rem, 1.3vw, 1.0625rem)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  maxWidth: "62ch",
                }}
              >
                {a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="px-8 py-32 sm:px-12 sm:py-44 lg:px-20"
      style={{
        borderTop: "1px solid var(--border-primary)",
      }}
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <div>
            <Reveal>
              <p
                className="mb-5"
                style={{
                  fontSize: "0.875rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-tertiary)",
                  fontWeight: 600,
                }}
              >
                Fragen
              </p>
            </Reveal>
            <Reveal>
              <h2
                style={{
                  fontSize: "clamp(2.1rem, 4.8vw, 3.6rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em",
                  fontWeight: 400,
                }}
              >
                Was du
                <br />
                wissen willst.
              </h2>
            </Reveal>
          </div>

          <div>
            {FAQS.map((faq, i) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
            ))}
            <div style={{ borderTop: "1px solid var(--border-primary)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
