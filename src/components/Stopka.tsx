import Link from "next/link";
import { GLOWNA, type Jezyk, KOTWICE, PORADNIK, ROZMIARY, sciezka } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { bezLamaniaMarki } from "@/lib/marka";
import { IMPORTER } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

/** Stopka: ciemniejsza od strony, górne rogi zaokrąglone. Pełny kontakt jest w płycie Kontakt nad nią. */
export function Stopka({ j }: { j: Jezyk }) {
  const t = slownik(j);
  return (
    <footer className="rounded-t-stopka bg-stopka text-cichy">
      <div className="mx-auto flex max-w-strona flex-col gap-8 px-5 pt-12 pb-10 md:flex-row md:items-start md:justify-between md:px-8 md:pt-14">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo-2026.svg" alt="MÄXX" width={166} height={30} className="h-6 w-auto" />
          <p className="mt-5 max-w-[42ch]">
            {t.stopka.importer} {sierotki(IMPORTER.nazwa)}, {IMPORTER.ulica},{" "}
            <span className="whitespace-nowrap">{IMPORTER.kodMiasto}</span>
            {t.kraj}.
          </p>
          {/* Link do importera przy jego nazwie, opisowy (nie goła domena). */}
          <p className="mt-1">
            <a
              href={IMPORTER.www}
              className="inline-block py-1.5 underline decoration-1 underline-offset-4 hover:text-tekst"
            >
              {t.stopka.stronaImportera}
            </a>
          </p>
          <p className="mt-3 text-maly">{bezLamaniaMarki(t.stopka.daneOpon)}</p>
        </div>
        <ul className="flex flex-col gap-y-1 md:flex-row md:flex-wrap md:justify-end md:gap-x-8">
          <li>
            <Link
              href={sciezka(j, ROZMIARY)}
              className="inline-block py-1.5 whitespace-nowrap hover:text-tekst hover:underline"
            >
              {t.stopka.wszystkieRozmiary}
            </Link>
          </li>
          <li>
            <a href={IMPORTER.mapa} className="inline-block py-1.5 whitespace-nowrap hover:text-tekst hover:underline">
              {t.stopka.mapa}
            </a>
          </li>
          <li>
            {/* Zwykłe <a>, nie <Link>: fragment ma ustawić :target (filtr osi). */}
            <a
              href={`${sciezka(j, GLOWNA)}#${KOTWICE[j].biezniki}`}
              className="inline-block py-1.5 whitespace-nowrap hover:text-tekst hover:underline"
            >
              {t.stopka.biezniki}
            </a>
          </li>
          {j === "pl" && (
            <li>
              <Link
                href={sciezka("pl", PORADNIK)}
                className="inline-block py-1.5 whitespace-nowrap hover:text-tekst hover:underline"
              >
                Poradnik
              </Link>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
