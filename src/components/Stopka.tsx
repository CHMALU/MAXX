import Link from "next/link";
import { IMPORTER } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

/** Stopka: ciemniejsza od strony, górne rogi zaokrąglone. Pełny kontakt jest w płycie Kontakt nad nią. */
export function Stopka() {
  return (
    <footer className="rounded-t-stopka bg-stopka text-cichy">
      <div className="mx-auto flex max-w-strona flex-col gap-8 px-5 pt-12 pb-10 md:flex-row md:items-start md:justify-between md:px-8 md:pt-14">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="MÄXX" width={166} height={30} className="h-6 w-auto" />
          <p className="mt-5 max-w-[42ch]">
            Importer w&nbsp;Polsce: {sierotki(IMPORTER.nazwa)}, {IMPORTER.ulica}, {IMPORTER.kodMiasto}.
          </p>
          <p className="mt-3 text-maly">Dane opon: prospekty producenta MÄXX 2024 i&nbsp;2025.</p>
        </div>
        <ul className="flex flex-col gap-y-1 md:flex-row md:gap-x-8">
          <li>
            <Link href="/opony" className="inline-block py-1.5 hover:text-tekst hover:underline">
              Wszystkie rozmiary
            </Link>
          </li>
          <li>
            <a href={IMPORTER.mapa} className="inline-block py-1.5 hover:text-tekst hover:underline">
              Mapa dojazdu
            </a>
          </li>
          <li>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- fragment ma ustawić :target (filtr osi) */}
            <a href="/#biezniki" className="inline-block py-1.5 hover:text-tekst hover:underline">
              Bieżniki według osi
            </a>
          </li>
          <li>
            <a href={IMPORTER.www} className="inline-block py-1.5 hover:text-tekst hover:underline">
              chmal.pl
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
