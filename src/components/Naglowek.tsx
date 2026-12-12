import Link from "next/link";
import { OS_ID, OS_KROTKO } from "@/dane/osie";
import type { Os } from "@/dane/typy";
import { IMPORTER } from "@/lib/strona";
import { LinkStrony } from "@/components/LinkStrony";

// Nawigacja według osi, jak „Achsübersicht” w prospekcie: klient szuka bieżnika na konkretną oś.
// Linki osi to zwykłe <a> do /#os: nawigacja po fragmencie ustawia :target, a filtr bieżników na głównej
// (globals.css) działa bez JS. <Link> z Next zmienia adres przez history API, które :target nie ustawia.
const OSIE_NAW: Os[] = ["prowadząca", "napędowa", "naczepa"];

export function Naglowek() {
  const tel = IMPORTER.telefony[0];
  return (
    <header className="relative z-10">
      <div className="mx-auto flex max-w-strona flex-wrap items-center gap-x-10 gap-y-1 px-5 pt-3 md:px-8 md:py-5">
        <Link href="/" className="shrink-0 py-2" aria-label="MÄXX, strona główna">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="" width={166} height={30} className="h-5 w-auto md:h-6" />
        </Link>
        {/* Telefon: pasek 4 równych pól pod logo (mieści się na 360 px); od md: linki w jednym rzędzie. */}
        <nav aria-label="Główna" className="order-3 -mx-5 w-[calc(100%+2.5rem)] md:order-none md:mx-0 md:w-auto">
          <ul className="grid grid-cols-4 border-y border-linia text-maly md:flex md:gap-x-8 md:border-0 md:text-tresc">
            {OSIE_NAW.map((o) => (
              <li key={o}>
                <a
                  href={`/#${OS_ID[o]}`}
                  className="flex min-h-11 items-center justify-center whitespace-nowrap text-cichy underline-offset-8 hover:text-tekst hover:underline md:justify-start"
                >
                  {OS_KROTKO[o]}
                </a>
              </li>
            ))}
            <li className="border-l border-linia md:pl-8">
              <LinkStrony
                href="/opony"
                className="flex min-h-11 items-center justify-center whitespace-nowrap text-cichy underline-offset-8 hover:text-tekst hover:underline aria-[current=page]:font-bold aria-[current=page]:text-tekst aria-[current=page]:underline aria-[current=page]:decoration-marka-jasna aria-[current=page]:decoration-2 md:justify-start"
              >
                Rozmiary
              </LinkStrony>
            </li>
          </ul>
        </nav>
        <a
          href={tel.href}
          className="ml-auto inline-flex min-h-11 items-center gap-2 font-bold whitespace-nowrap tabular-nums underline-offset-4 hover:text-marka-jasna hover:underline"
        >
          <span className="hidden font-normal text-cichy sm:inline">Importer:</span>
          {tel.wyswietl}
        </a>
      </div>
    </header>
  );
}
