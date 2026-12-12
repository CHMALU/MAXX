"use client";

import { usePathname } from "next/navigation";
import { JEZYKI, type Jezyk, rozpoznaj, sciezka } from "@/i18n/adresy";
import { NAZWA_JEZYKA } from "@/i18n/slownik";

/**
 * PL / EN / DE: każdy kod prowadzi do odpowiednika bieżącej strony (model → ten sam model), zwykłym linkiem
 * (inny język to inny root layout, więc i tak pełne wczytanie). Adres z usePathname jest znany już przy eksporcie,
 * więc linki są w HTML bez JS. Bez automatycznych przekierowań po języku przeglądarki.
 */
export function PrzelacznikJezyka({ j, etykieta }: { j: Jezyk; etykieta: string }) {
  const { s } = rozpoznaj(usePathname() ?? "/");
  return (
    <nav aria-label={etykieta}>
      <ul className="flex items-center">
        {JEZYKI.map((k) => (
          <li key={k}>
            <a
              href={sciezka(k, s)}
              hrefLang={k}
              lang={k}
              aria-current={k === j ? "true" : undefined}
              className="flex min-h-11 items-center px-1.5 text-maly max-[24rem]:px-1 text-cichy underline-offset-8 hover:text-tekst hover:underline aria-[current=true]:font-bold aria-[current=true]:text-tekst aria-[current=true]:underline aria-[current=true]:decoration-marka-jasna aria-[current=true]:decoration-2"
            >
              {k.toUpperCase()}
              <span className="sr-only"> {NAZWA_JEZYKA[k]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
