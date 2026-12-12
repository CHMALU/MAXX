import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import { Naglowek } from "@/components/Naglowek";
import { Stopka } from "@/components/Stopka";
import { STRONA } from "@/lib/strona";
import "./globals.css";

// Lato: krój starej strony z 2023 (Łukasz Dziedzic), cyfry równej szerokości (docs/design/kierunek.md).
// 400 tekst, 700 nagłówki, 900 nazwy modeli. latin-ext = ąćęłńśźż (w latin jest tylko ó).
const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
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
export const viewport: Viewport = { themeColor: "#0b0c10", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={lato.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-20 focus:rounded-pigulka focus:bg-tekst focus:px-5 focus:py-2.5 focus:font-bold focus:text-noc"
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
