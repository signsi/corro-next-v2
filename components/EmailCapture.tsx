"use client";

import { useState } from "react";

type State = "idle" | "loading" | "success" | "error";

const PHOTO =
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=80";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setState("success");
      } else {
        throw new Error();
      }
    } catch {
      setState("error");
      setErrorMsg("Etwas ist schiefgelaufen. Bitte versuche es nochmal.");
    }
  };

  return (
    <section
      id="einladung"
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      {/* Photo */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${PHOTO})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      />

      {/* Gradient — only at the bottom for text legibility */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, transparent 38%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.62) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        className="relative w-full px-8 pb-16 pt-32 sm:px-12 sm:pb-20 lg:px-20 lg:pb-24"
        style={{ zIndex: 1 }}
      >
        <div className="mx-auto max-w-[1520px]">
          {state === "success" ? (
            <div style={{ maxWidth: "52ch" }}>
              <p
                style={{
                  fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  fontWeight: 400,
                  color: "#fff",
                  marginBottom: "1rem",
                }}
              >
                Wir melden uns.
              </p>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.0625rem" }}>
                Wenn du dran bist, schreiben wir dir persönlich.
              </p>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
              {/* Headline */}
              <div>
                <p
                  className="mb-4"
                  style={{
                    fontSize: "0.8125rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.55)",
                    fontWeight: 600,
                  }}
                >
                  Einladung
                </p>
                <h2
                  style={{
                    fontSize: "clamp(2.4rem, 5.2vw, 4.5rem)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.03em",
                    fontWeight: 400,
                    color: "#fff",
                  }}
                >
                  Dabei sein,
                  <br />
                  wenn es losgeht.
                </h2>
              </div>

              {/* Form */}
              <div>
                <p
                  style={{
                    color: "rgba(255,255,255,0.72)",
                    lineHeight: 1.6,
                    fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
                    marginBottom: "2rem",
                    maxWidth: "38ch",
                  }}
                >
                  corro ist noch nicht öffentlich. Wir wachsen bewusst langsam –
                  über persönliche Einladungen. Trag dich ein und wir melden uns,
                  wenn du dran bist.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:gap-3">
                  <label htmlFor="email-input" className="sr-only">
                    E-Mail-Adresse
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="deine@email.ch"
                    required
                    disabled={state === "loading"}
                    className="flex-1 rounded-full outline-none transition-all disabled:opacity-50"
                    style={{
                      fontSize: "1rem",
                      padding: "1rem 1.5rem",
                      background: "rgba(255,255,255,0.92)",
                      border: "none",
                      color: "#1a0a3c",
                    }}
                  />
                  <button
                    type="submit"
                    disabled={state === "loading" || !email.trim()}
                    className="whitespace-nowrap rounded-full font-medium transition-all hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      fontSize: "1rem",
                      letterSpacing: "0.01em",
                      padding: "1rem 2rem",
                      background: "var(--violet-950)",
                      color: "#fff",
                      border: "none",
                    }}
                  >
                    {state === "loading" ? "Wird gesendet …" : "Einladung anfragen"}
                  </button>
                </form>

                {state === "error" && (
                  <p className="mt-3 text-sm" style={{ color: "rgba(255,180,180,0.95)" }}>
                    {errorMsg}
                  </p>
                )}

                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.5,
                    marginTop: "1rem",
                  }}
                >
                  Kein Spam. Keine Weitergabe. Nur eine Nachricht, wenn es soweit ist.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
