"use client";

import { useState } from "react";

type State = "idle" | "loading" | "success" | "error";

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
      className="px-8 py-36 sm:px-12 sm:py-52 lg:px-20"
      style={{ background: "var(--bg-primary)", borderTop: "1px solid var(--border-primary)" }}
    >
      <div className="mx-auto max-w-[600px] text-center">
        <h2
          className="mb-6 font-light"
          style={{
            fontSize: "clamp(2.7rem, 6.2vw, 4.8rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            fontWeight: 300,
          }}
        >
          Lass dich verbinden
        </h2>
        <p
          className="mb-14"
          style={{
            color: "var(--text-secondary)",
            lineHeight: 1.65,
            fontSize: "clamp(1.0625rem, 1.45vw, 1.25rem)",
          }}
        >
          Nur über Einladung.{" "}
          <span style={{ color: "var(--text-tertiary)" }}>
            Wir melden uns, sobald du eingeladen werden kannst.
          </span>
        </p>

        {state === "success" ? (
          <p
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              fontSize: "1.1875rem",
            }}
          >
            Wir melden uns.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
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
              className="flex-1 rounded-full border px-6 py-4 outline-none transition-all disabled:opacity-50"
              style={{
                fontSize: "1.0625rem",
                background: "var(--bg-secondary)",
                borderColor: "var(--border-primary)",
                color: "var(--text-primary)",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--border-focus)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "";
              }}
            />
            <button
              type="submit"
              disabled={state === "loading" || !email.trim()}
              className="whitespace-nowrap rounded-full bg-violet-primary px-9 py-4 font-medium text-white transition-all hover:bg-violet-periwinkle disabled:cursor-not-allowed disabled:opacity-50"
              style={{
                fontSize: "1rem",
                letterSpacing: "0.01em",
              }}
            >
              {state === "loading" ? "Wird gesendet..." : "Einladung erhalten"}
            </button>
          </form>
        )}

        {state === "error" && (
          <p className="mt-4 text-sm" style={{ color: "var(--status-error)" }}>
            {errorMsg}
          </p>
        )}
      </div>
    </section>
  );
}