"use client";

import Reveal from "@/components/Reveal";
import CircleGraph from "@/components/CircleGraph";

export default function ConceptSection() {
  return (
    <section
      id="konzept"
      className="px-8 py-32 sm:px-12 sm:py-44 lg:px-20"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-primary)",
      }}
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">
          {/* Text */}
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
                Konzept
              </p>
            </Reveal>
            <Reveal>
              <h2
                className="mb-8"
                style={{
                  fontSize: "clamp(2.1rem, 4.8vw, 3.6rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em",
                  fontWeight: 400,
                }}
              >
                Nicht suchen.{" "}
                <span style={{ color: "var(--text-secondary)" }}>
                  Gefunden werden.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p
                style={{
                  fontSize: "clamp(1.0625rem, 1.45vw, 1.25rem)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.65,
                  maxWidth: "38ch",
                }}
              >
                Hinter jeder guten Verbindung steht jemand, der beide Seiten
                kennt. corro macht genau das sichtbar: Menschen in deinem Umfeld
                bringen dich mit anderen zusammen – nicht weil du gut klingst,
                sondern weil du wirklich passt.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <ul className="mt-10 space-y-3">
                {[
                  "Verbindungen entstehen durch Vertrauen, nicht Algorithmen",
                  "Dein Umfeld kennt dich besser als ein Profil",
                  "Qualität vor Quantität – weniger, dafür wirklich passend",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      style={{
                        color: "var(--connection-line)",
                        flexShrink: 0,
                        marginTop: 2,
                        fontWeight: 600,
                      }}
                    >
                      –
                    </span>
                    <span
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
                        lineHeight: 1.6,
                      }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Animation */}
          <Reveal delay={0.1}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "320px",
                padding: "var(--space-2xl)",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-primary)",
                borderRadius: "20px",
              }}
            >
              <CircleGraph theme="dark" loop={true} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
