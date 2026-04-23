import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "corro - Lerne Menschen kennen, nicht Profile",
  description:
    "corro verbindet dich über Menschen, nicht über Profile. Nur über Einladung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={dmSans.variable} data-theme="light">
      <body>{children}</body>
    </html>
  );
}
