import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/cyrillic-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import { name, role } from "./resume";

export const metadata: Metadata = {
  title: `${name} — ${role}`,
  description: "Резюме Go Backend Developer из Екатеринбурга. Опыт работы в K-Telecom и SpectrumData, проект NEXCODE и технические навыки.",
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body id="top">{children}</body>
    </html>
  );
}
