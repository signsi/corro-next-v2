import EmailCapture from "@/components/EmailCapture";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import Reveal from "@/components/Reveal";
import SectionBlock from "@/components/SectionBlock";
import StickyCTA from "@/components/StickyCTA";

const INSIGHT_CARDS = [
  {
    brand: "01",
    kpi: "Leben",
    headline: "kennen dich aus dem echten Leben",
    sub: "Nicht aus einem Profil, sondern aus gemeinsamen Momenten.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    brand: "02",
    kpi: "Kontext",
    headline: "sehen, wie du wirklich auftrittst",
    sub: "Im Freundeskreis, im Team, im Alltag.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    brand: "03",
    kpi: "Vertrauen",
    headline: "ordnen dich ehrlich ein",
    sub: "Nicht was gut klingt, sondern was wirklich passt.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    brand: "04",
    kpi: "Verbindung",
    headline: "verbinden dich bewusst weiter",
    sub: "Zu Menschen, die dich wirklich verstehen könnten.",
    image:
      "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?auto=format&fit=crop&w=1200&q=80",
  },
];

const POSITIONING_LEFT = ["dich vergleichst", "Aufmerksamkeit suchst", "dich optimierst"];
const POSITIONING_RIGHT = [
  "dich jemand versteht",
  "dich jemand einordnet",
  "dich jemand bewusst verbindet",
];

export default function Home() {
  return (
    <>
      <Header />
      <StickyCTA />

      <main>
        <HeroSection />

        <SectionBlock
          id="problem"
          headline="Du bist mehr als das, was du über dich schreiben kannst."
        >
          <p style={{ color: "var(--color-violet-lavender)" }}>
            Profile zeigen nur einen Ausschnitt. Menschen wählen Eigenschaften,
            die gut wirken. Andere sehen nur das, was präsentiert wird.
          </p>
          <p>
            Am Ende entsteht ein Bild, das weder dir noch anderen wirklich
            entspricht.
          </p>
        </SectionBlock>

        {/* Insight – 3 feature cards */}
        <section
          id="insight"
          className="px-8 py-32 sm:px-12 sm:py-44 lg:px-20"
          style={{
            background: "var(--bg-secondary)",
            borderTop: "1px solid var(--border-primary)",
          }}
        >
          <div className="mx-auto max-w-[1520px]">
            <Reveal>
              <h2
                className="mb-14 font-light"
                style={{
                  fontSize: "clamp(2.25rem, 5.6vw, 4.1rem)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  fontWeight: 400,
                }}
              >
                Die besten Informationen über dich haben nicht du selbst.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p
                style={{
                  color: "var(--text-tertiary)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  marginBottom: "1.5rem",
                }}
              >
                Menschen, die dich kennen:
              </p>
            </Reveal>
            <div className="grid gap-4 lg:gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {INSIGHT_CARDS.map((card, i) => (
                <Reveal key={card.brand} delay={0.1 + i * 0.1}>
                  <div
                    className="flex h-full flex-col"
                    style={{
                      backgroundImage: `linear-gradient(to bottom, rgb(11 11 20 / 0.52) 0%, rgb(11 11 20 / 0.14) 34%, rgb(11 11 20 / 0.12) 52%, rgb(11 11 20 / 0.86) 100%), radial-gradient(circle at 50% 100%, rgb(11 11 20 / 0.45) 0%, transparent 60%), url(${card.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.12), 0 22px 34px -24px rgb(11 11 20 / 0.65)",
                      borderRadius: "14px",
                      padding: "var(--space-xl)",
                      minHeight: "clamp(30rem, 36vw, 38rem)",
                      gap: "var(--space-md)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.8125rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(245,243,255,0.95)",
                        fontWeight: 600,
                        alignSelf: "flex-start",
                        background: "rgb(11 11 20 / 0.42)",
                        border: "1px solid rgb(245 243 255 / 0.24)",
                        borderRadius: "999px",
                        padding: "0.25rem 0.6rem",
                      }}
                    >
                      {card.brand}
                    </span>

                    <div className="mt-auto flex flex-col gap-3">
                      <p
                        style={{
                          color: "var(--color-white)",
                          lineHeight: 1.02,
                          fontSize: "clamp(2.25rem, 2.8vw, 3.25rem)",
                          fontWeight: 600,
                          letterSpacing: "-0.03em",
                          textWrap: "balance",
                        }}
                      >
                        {card.kpi}
                      </p>
                      <p
                        style={{
                          color: "rgba(245,243,255,0.96)",
                          lineHeight: 1.18,
                          fontSize: "clamp(1.35rem, 1.3vw, 1.65rem)",
                          fontWeight: 600,
                          maxWidth: "14ch",
                        }}
                      >
                        {card.headline}
                      </p>
                      <p
                        style={{
                          color: "rgba(245,243,255,0.9)",
                          lineHeight: 1.45,
                          fontSize: "clamp(1rem, 1.02vw, 1.1rem)",
                        }}
                      >
                        {card.sub}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.4}>
              <p
                className="mt-12"
                style={{
                  color: "var(--text-secondary)",
                  lineHeight: 1.65,
                  fontSize: "clamp(1.0625rem, 1.45vw, 1.25rem)",
                }}
              >
                Sie wissen, wer du bist – ohne dass du es erklären musst.
              </p>
            </Reveal>
          </div>
        </section>

        <SectionBlock
          id="loesung"
          headline="corro verbindet dich über Menschen, nicht über Profile."
        >
          <p>
            Dein Umfeld bringt dich in Kontext. Menschen empfehlen dich weiter.
            Verbindungen entstehen durch Vertrauen.
          </p>
          <p
            style={{
              color: "var(--text-primary)",
              borderLeft: "2px solid var(--accent-primary)",
              paddingLeft: "1.25rem",
              marginTop: "2rem",
            }}
          >
            Nicht weil du dich gut darstellst –<br />
            sondern weil dich jemand wirklich kennt.
          </p>
        </SectionBlock>

        <HowItWorks />

        {/* Positionierung – comparison card */}
        <section
          id="positionierung"
          className="px-8 py-32 sm:px-12 sm:py-44 lg:px-20"
          style={{
            background: "var(--bg-secondary)",
            borderTop: "1px solid var(--border-primary)",
          }}
        >
          <div className="mx-auto max-w-[1520px]">
            <Reveal>
              <p
                className="mb-4"
                style={{
                  fontSize: "0.875rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-tertiary)",
                  fontWeight: 600,
                }}
              >
                Positionierung
              </p>
            </Reveal>
            <Reveal>
              <h2
                className="mb-12 font-light"
                style={{
                  fontSize: "clamp(2.2rem, 5.3vw, 3.85rem)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  fontWeight: 400,
                }}
              >
                Nicht für Dating gebaut.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-primary)",
                  borderRadius: "16px",
                  padding: "clamp(2rem, 4vw, 3rem)",
                }}
              >
                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <p
                      className="mb-6 text-xs uppercase tracking-widest"
                      style={{ color: "var(--text-tertiary)", fontSize: "0.8125rem" }}
                    >
                      Nicht ein Ort, an dem du
                    </p>
                    <ul className="space-y-3">
                      {POSITIONING_LEFT.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2"
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: "clamp(1.0625rem, 1.4vw, 1.1875rem)",
                            lineHeight: 1.65,
                          }}
                        >
                          <span
                            style={{ color: "var(--text-tertiary)", flexShrink: 0, marginTop: 2 }}
                          >
                            –
                          </span>
                          <span
                            style={{
                              background: "rgba(196, 181, 253, 0.1)",
                              border: "1px solid rgba(196, 181, 253, 0.22)",
                              borderRadius: "999px",
                              padding: "var(--space-xs) var(--space-sm)",
                            }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    className="border-t pt-8 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0"
                    style={{ borderColor: "var(--border-primary)" }}
                  >
                    <p
                      className="mb-6 text-xs uppercase tracking-widest"
                      style={{ color: "var(--text-tertiary)", fontSize: "0.8125rem" }}
                    >
                      Sondern ein Ort, an dem
                    </p>
                    <ul className="space-y-3">
                      {POSITIONING_RIGHT.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2"
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: "clamp(1.0625rem, 1.4vw, 1.1875rem)",
                            lineHeight: 1.65,
                          }}
                        >
                          <span
                            style={{ color: "var(--connection-line)", flexShrink: 0, marginTop: 2 }}
                          >
                            –
                          </span>
                          <span
                            style={{
                              background: "rgba(34, 255, 170, 0.08)",
                              border: "1px solid rgba(34, 255, 170, 0.2)",
                              borderRadius: "999px",
                              padding: "var(--space-xs) var(--space-sm)",
                            }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <p
                className="mt-10 text-sm"
                style={{ color: "var(--text-tertiary)", letterSpacing: "0.02em" }}
              >
                Was daraus entsteht, ist offen.
              </p>
            </Reveal>
          </div>
        </section>

        <SectionBlock
          id="vertrauen"
          headline="Deine Zeit ist zu wertvoll für irrelevante Begegnungen."
          headlineSize="md"
        >
          <p>Weniger Kontakte. Dafür die richtigen. Mit echtem Kontext.</p>
          <p>Die richtige Begegnung ist mehr wert als hundert Matches.</p>
          <div
            style={{
              marginTop: "var(--space-2xl)",
              padding: "var(--space-xl)",
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-primary)",
              borderRadius: "14px",
            }}
          >
            <p
              style={{
                fontSize: "clamp(1.1rem, 2vw, 1.375rem)",
                fontWeight: 300,
                lineHeight: 1.5,
                color: "var(--text-primary)",
                marginBottom: "1.25rem",
              }}
            >
              corro fühlt sich an wie ein gemeinsamer Freund.
            </p>
            <ul className="space-y-2">
              {[
                "dich wirklich kennt",
                "dich nicht erklären lässt",
                "genau weiss, wen du kennenlernen solltest",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span style={{ color: "var(--connection-line)", flexShrink: 0 }}>–</span>
                  <span
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "clamp(1.0625rem, 1.4vw, 1.1875rem)",
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </SectionBlock>

        <EmailCapture />
      </main>

      <Footer />
    </>
  );
}
