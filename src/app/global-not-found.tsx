import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { metadaneSzkieletu, Szkielet, VIEWPORT } from "@/widoki/Szkielet";

// Jedna strona 404 dla całej witryny (dwa root layouty: app/(pl) i app/[lang]); eksport zapisuje ją jako out/404.html,
// a Apache podaje ją przez ErrorDocument. Po polsku, z linkami do wersji en i de.
export const metadata: Metadata = {
  ...metadaneSzkieletu("pl"),
  title: "Nie ma takiej strony | MÄXX",
  robots: { index: false },
};
export const viewport = VIEWPORT;

export default function GlobalNotFound() {
  return (
    <Szkielet j="pl">
      <div className="mx-auto max-w-strona px-5 pt-14 pb-24 text-center md:px-8 md:pt-24 md:pb-32">
        <h1 className="text-tytul font-normal tracking-[-0.005em]">Nie ma takiej strony</h1>
        <p className="mx-auto mt-5 max-w-[44ch] text-wiekszy text-cichy">
          Adres mógł się zmienić przy przebudowie strony. Wszystkie opony MÄXX są w&nbsp;tabeli rozmiarów.
        </p>
        <p className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/opony"
            className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-bold text-bialy transition-colors hover:bg-marka-hover"
          >
            Rozmiary
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center rounded-pigulka border border-linia-mocna px-7 font-bold transition-colors hover:border-tekst"
          >
            Strona główna
          </Link>
        </p>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-cichy">
          <li lang="en">
            Page not found:{" "}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- inny root layout: pełne wczytanie */}
            <a href="/en" hrefLang="en" className="text-marka-jasna underline underline-offset-4 hover:decoration-2">
              English version
            </a>
          </li>
          <li lang="de">
            Seite nicht gefunden:{" "}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- inny root layout: pełne wczytanie */}
            <a href="/de" hrefLang="de" className="text-marka-jasna underline underline-offset-4 hover:decoration-2">
              deutsche Version
            </a>
          </li>
        </ul>
      </div>
    </Szkielet>
  );
}
