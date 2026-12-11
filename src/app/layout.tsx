import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Naglowek } from "@/components/Naglowek";
import { Stopka } from "@/components/Stopka";
import { STRONA } from "@/lib/strona";
import "./globals.css";

// Archivo z osią szerokości (docs/design/kierunek.md). latin-ext = ąćęłńśźż (w latin jest tylko ó).
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(STRONA.url),
  title: { default: "Opony ciężarowe MÄXX", template: "%s | MÄXX" },
  description: STRONA.opisDomyslny,
  openGraph: { type: "website", locale: "pl_PL", siteName: "MÄXX", images: ["/og/maxx.jpg"] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: false },
};

// Kolor paska przeglądarki = --color-noc (metadane wymagają wartości, nie zmiennej CSS).
// Kolor paska przeglądarki = kolor stopki (token --color-stopka); Viewport nie przyjmuje zmiennych CSS.
export const viewport: Viewport = { themeColor: "#1f2328" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={archivo.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:bg-bialy focus:px-4 focus:py-2"
        >
          Przejdź do treści
        </a>
        <Naglowek />
        <main id="tresc" className="flex-1">
          {children}
        </main>
        <Stopka />
      </body>
    </html>
  );
}
