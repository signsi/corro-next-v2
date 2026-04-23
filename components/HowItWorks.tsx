import Reveal from "@/components/Reveal";

const STEPS = [
  {
    n: "01",
    text: "Du bist Teil eines Netzwerks von Menschen, die dich kennen.",
  },
  {
    n: "02",
    text: "Diese Menschen verstehen, wie du bist – im Kontext des echten Lebens.",
  },
  {
    n: "03",
    text: "Sie bringen dich mit anderen zusammen, die für dich spannend sein könnten.",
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
            className="mb-16 font-light"
            style={{
              fontSize: "clamp(2.2rem, 5.6vw, 4rem)",
              lineHeight: 1.14,
              letterSpacing: "-0.025em",
              fontWeight: 400,
            }}
          >
            Wie es funktioniert
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.12}>
              <div
                className="flex h-full flex-col"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-primary)",
                  borderRadius: "16px",
                  padding: "2rem",
                  minHeight: "240px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    fontSize: "6rem",
                    fontWeight: 300,
                    lineHeight: 1,
                    letterSpacing: "-0.05em",
                    color: "rgba(196, 181, 253, 0.14)",
                    display: "block",
                    userSelect: "none",
                  }}
                >
                  {step.n}
                </span>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    lineHeight: 1.65,
                    fontSize: "clamp(1.0625rem, 1.4vw, 1.1875rem)",
                    marginTop: "auto",
                    paddingTop: "1rem",
                  }}
                >
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.35}>
          <p
            className="mt-12"
            style={{
              color: "var(--text-tertiary)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontSize: "0.8125rem",
            }}
          >
            Ohne Swipen · Ohne Optimieren · Ohne Druck
          </p>
        </Reveal>
      </div>
    </section>
  );
}
