import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import { Naglowek } from "@/components/Naglowek";
import { Stopka } from "@/components/Stopka";
import { type Jezyk, KOTWICE } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { ogWspolne } from "@/lib/seo";
import { STRONA } from "@/lib/strona";

// Lato: krój starej strony z 2023 (Łukasz Dziedzic), cyfry równej szerokości (docs/design/kierunek.md).
// 400 tekst, 700 nagłówki, 900 nazwy modeli. latin-ext = ąćęłńśźż (w latin jest tylko ó; ä, ö, ü, ß są w latin).
const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

/** Metadane wspólne dla języka (root layouty app/(pl) i app/[lang]); strony dokładają swoje (src/lib/seo.ts). */
export function metadaneSzkieletu(j: Jezyk): Metadata {
  const t = slownik(j);
  return {
    metadataBase: new URL(STRONA.url),
    title: { default: t.meta.tytul, template: "%s | MÄXX" },
    description: t.meta.opis,
    openGraph: ogWspolne(j),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      apple: "/apple-touch-icon.png",
    },
    formatDetection: { telephone: false },
  };
}

// Kolor paska przeglądarki = --color-noc (metadane wymagają wartości, nie zmiennej CSS).
export const VIEWPORT: Viewport = { themeColor: "#0b0c10", colorScheme: "dark" };

/** Dokument strony w języku `j`: <html lang>, przeskok do treści, nagłówek, treść, stopka. */
export function Szkielet({ j, children }: { j: Jezyk; children: React.ReactNode }) {
  const t = slownik(j);
  return (
    <html lang={j} className={lato.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href={`#${KOTWICE[j].tresc}`}
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-20 focus:rounded-pigulka focus:bg-tekst focus:px-5 focus:py-2.5 focus:font-bold focus:text-noc"
        >
          {t.przejdzDoTresci}
        </a>
        <Naglowek j={j} />
        <main id={KOTWICE[j].tresc} className="flex-1">
          {children}
        </main>
        <Stopka j={j} />
      </body>
    </html>
  );
}
