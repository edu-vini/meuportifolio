import type { Metadata, Viewport } from "next";
import { Anybody, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  title: "Vinicius Santos",
  description: "Portfólio de Vinicius Santos, desenvolvedor web e backend: ERPs, PDVs, integrações fiscais, TEF e impressão térmica.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1D1C22" },
    { media: "(prefers-color-scheme: dark)", color: "#14161B" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${anybody.variable} ${instrument.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
