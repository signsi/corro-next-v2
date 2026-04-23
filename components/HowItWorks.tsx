import Reveal from "@/components/Reveal";

const STEPS = [
  {
    n: "01",
    headline: "Dein Umfeld\nkennt dich.",
    text: "Nicht aus einem Profil – aus gemeinsamen Momenten, Gesprächen, echten Erlebnissen.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
  },
  {
    n: "02",
    headline: "Jemand stellt\neuch vor.",
    text: "Jemand, der beide Seiten kennt, vermittelt bewusst – weil er weiss, dass es passt.",
    image:
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=800&q=80",
  },
  {
    n: "03",
    headline: "corro macht\nes sichtbar.",
    text: "Die Verbindung entsteht nicht zufällig – sondern durch echtes Vertrauen im Netzwerk.",
    image:
      "https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=800&q=80",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="wie-es-funktioniert"
      className="px-8 py-32 sm:px-12 sm:py-44 lg:px-20"
      style={{
        background: "var(--bg-primary)",
        borderTop: "1px solid var(--border-primary)",
      }}
    >
      <div className="mx-auto max-w-[1520px]">
        <Reveal>
          <h2
            className="mb-14"
            style={{
              fontSize: "clamp(2.2rem, 5.6vw, 4rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              fontWeight: 400,
            }}
          >
            Wie es
            <br />
            funktioniert.
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.1}>
              <div
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.02) 0%, transparent 28%, rgba(0,0,0,0.78) 100%), url(${step.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "16px",
                  minHeight: "clamp(28rem, 34vw, 40rem)",
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.55)",
                    fontWeight: 600,
                  }}
                >
                  {step.n}
                </span>

                <div style={{ marginTop: "auto" }}>
                  <p
                    style={{
                      color: "#fff",
                      fontSize: "clamp(1.75rem, 2.6vw, 2.5rem)",
                      fontWeight: 600,
                      lineHeight: 1.1,
                      letterSpacing: "-0.025em",
                      marginBottom: "0.875rem",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {step.headline}
                  </p>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.72)",
                      fontSize: "clamp(0.9375rem, 1.1vw, 1rem)",
                      lineHeight: 1.6,
                      maxWidth: "26ch",
                    }}
                  >
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
