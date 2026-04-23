import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";

interface Props {
  id?: string;
  headline: string;
  children: ReactNode;
  headlineSize?: "md" | "lg";
  wide?: boolean;
}

export default function SectionBlock({
  id,
  headline,
  children,
  headlineSize = "lg",
  wide = false,
}: Props) {
  return (
    <section
      id={id}
      className="px-8 py-32 sm:px-12 sm:py-44 lg:px-20"
      style={{
        background: "var(--bg-primary)",
        borderTop: "1px solid var(--border-primary)",
      }}
    >
      <div className={`mx-auto ${wide ? "max-w-[1520px]" : "max-w-[960px]"}`}>
        <Reveal>
          <h2
            className="mb-14 font-light"
            style={{
              fontSize:
                headlineSize === "lg"
                  ? "clamp(2.2rem, 5.6vw, 4rem)"
                  : "clamp(1.95rem, 3.7vw, 2.8rem)",
              lineHeight: 1.14,
              letterSpacing: "-0.025em",
              fontWeight: 400,
            }}
          >
            {headline}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div
            className="space-y-5"
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.65,
              fontSize: "clamp(1.0625rem, 1.45vw, 1.25rem)",
            }}
          >
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
