import Link from "next/link";
import type { Os } from "@/dane/typy";
import { GLOWNA, type Jezyk, KOTWICE, ROZMIARY, sciezka } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { IMPORTER } from "@/lib/strona";
import { LinkStrony } from "@/components/LinkStrony";
import { PrzelacznikJezyka } from "@/components/PrzelacznikJezyka";

// Nawigacja według osi, jak „Achsübersicht” w prospekcie: klient szuka bieżnika na konkretną oś.
// Linki osi to zwykłe <a> do /#os: nawigacja po fragmencie ustawia :target, a filtr bieżników na głównej
// (globals.css) działa bez JS. <Link> z Next zmienia adres przez history API, które :target nie ustawia.
const OSIE_NAW: Os[] = ["prowadząca", "napędowa", "naczepa"];

export function Naglowek({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const tel = IMPORTER.telefony[0];
  const glowna = sciezka(j, GLOWNA);
  return (
    <header className="relative z-10">
      {/* Poniżej 384 px (np. 360) logo, telefon i języki ciaśniej, żeby zostały w jednym rzędzie. */}
      <div className="mx-auto flex max-w-strona flex-wrap items-center gap-x-3 gap-y-1 px-5 pt-3 max-[24rem]:gap-x-2 md:gap-x-10 md:px-8 md:py-5">
        <Link href={glowna} className="shrink-0 py-2" aria-label={t.naglowek.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo-2026.svg" alt="" width={166} height={30} className="h-5 w-auto max-[24rem]:h-4 md:h-6" />
        </Link>
        {/* Telefon: pasek 4 pól pod logo, szerokość pola według napisu, wolne miejsce po równo (de „Antriebsachse”
            mieści się na 360 px); od md: linki w jednym rzędzie. */}
        <nav aria-label={t.naglowek.nawigacja} className="order-3 -mx-5 w-[calc(100%+2.5rem)] md:order-none md:mx-0 md:w-auto">
          <ul className="grid grid-cols-[repeat(4,auto)] border-y border-linia text-maly md:flex md:gap-x-8 md:border-0 md:text-tresc">
            {OSIE_NAW.map((o) => (
              <li key={o}>
                <a
                  href={`${glowna}#${KOTWICE[j].osie[o]}`}
                  className="flex min-h-11 items-center justify-center whitespace-nowrap text-cichy underline-offset-8 hover:text-tekst hover:underline md:justify-start"
                >
                  {t.os.krotko[o]}
                </a>
              </li>
            ))}
            <li className="border-l border-linia md:pl-8">
              <LinkStrony
                href={sciezka(j, ROZMIARY)}
                className="flex min-h-11 items-center justify-center whitespace-nowrap text-cichy underline-offset-8 hover:text-tekst hover:underline aria-[current=page]:font-bold aria-[current=page]:text-tekst aria-[current=page]:underline aria-[current=page]:decoration-marka-jasna aria-[current=page]:decoration-2 md:justify-start"
              >
                {t.naglowek.rozmiary}
              </LinkStrony>
            </li>
          </ul>
        </nav>
        <a
          href={tel.href}
          className="ml-auto inline-flex min-h-11 items-center gap-2 font-bold whitespace-nowrap tabular-nums underline-offset-4 hover:text-marka-jasna hover:underline max-[24rem]:text-maly"
        >
          <span className="hidden font-normal text-cichy sm:inline">{t.naglowek.importer}</span>
          {tel.wyswietl}
        </a>
        {/* Języki: w pierwszym rzędzie obok telefonu (telefon 390 px: logo, telefon, PL EN DE). */}
        <div className="-mr-1.5 max-[24rem]:-mr-1 md:-ml-6">
          <PrzelacznikJezyka j={j} etykieta={t.naglowek.jezyk} />
        </div>
      </div>
    </header>
  );
}
