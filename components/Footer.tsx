import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between px-8 py-10 sm:px-12 lg:px-20"
      style={{
        borderTop: "1px solid var(--border-secondary)",
        background: "var(--bg-primary)",
      }}
    >
      <div className="flex items-center gap-3">
        <Image
          src="/corro-bildmarke.svg"
          alt=""
          width={22}
          height={22}
          className="logo-img"
          style={{ height: 22, width: "auto", display: "block", opacity: 0.6 }}
        />
        <Image
          src="/corro-schrift.svg"
          alt="corro"
          width={68}
          height={13}
          className="logo-img"
          style={{ height: 13, width: "auto", display: "block", opacity: 0.5 }}
        />
      </div>
      <nav className="flex gap-8" aria-label="Rechtliche Links">
        {["Datenschutz", "Impressum"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs transition-colors hover:text-violet-lavender"
            style={{ color: "var(--text-tertiary)", letterSpacing: "0.05em" }}
          >
            {link}
          </a>
        ))}
      </nav>
    </footer>
  );
}