import Link from "next/link";
import { OS_ID, OS_KROTKO } from "@/dane/osie";
import type { Os } from "@/dane/typy";
import { IMPORTER } from "@/lib/strona";

// Nawigacja według osi, jak „Achsübersicht” w prospekcie: klient szuka bieżnika na konkretną oś.
const OSIE_NAW: Os[] = ["prowadząca", "napędowa", "naczepa"];

export function Naglowek() {
  const tel = IMPORTER.telefony[0];
  return (
    <header className="border-b border-linia bg-bialy">
      <div className="mx-auto flex max-w-strona flex-wrap items-center gap-x-8 gap-y-2 px-5 pt-3 md:px-8 md:py-4">
        <Link href="/" className="shrink-0 py-1" aria-label="MÄXX, strona główna">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="" width={166} height={30} className="h-5 w-auto md:h-6" />
        </Link>
        {/* Telefon: pasek 4 równych pól pod logo (mieści się na 360 px); od md: linki w jednym rzędzie. */}
        <nav aria-label="Główna" className="order-3 -mx-5 w-[calc(100%+2.5rem)] md:order-none md:mx-0 md:w-auto">
          <ul className="grid grid-cols-4 border-t border-linia text-maly md:flex md:gap-x-7 md:border-t-0 md:text-tresc">
            {OSIE_NAW.map((o) => (
              <li key={o}>
                <Link
                  href={`/#${OS_ID[o]}`}
                  className="flex min-h-11 items-center justify-center whitespace-nowrap underline-offset-4 hover:underline md:justify-start"
                >
                  {OS_KROTKO[o]}
                </Link>
              </li>
            ))}
            <li className="border-l border-linia md:pl-7">
              <Link
                href="/opony"
                className="flex min-h-11 items-center justify-center font-semibold whitespace-nowrap underline-offset-4 hover:underline md:justify-start"
              >
                Rozmiary
              </Link>
            </li>
          </ul>
        </nav>
        <a
          href={tel.href}
          className="ml-auto inline-flex min-h-11 items-center gap-2 font-semibold whitespace-nowrap tabular-nums hover:text-marka"
        >
          <span className="hidden font-normal text-cichy sm:inline">Importer:</span>
          {tel.wyswietl}
        </a>
      </div>
    </header>
  );
}
