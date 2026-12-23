import Link from "next/link";
import type { Model } from "@/dane/typy";
import { osieModelu, unikalneRozmiary, wyrozniki } from "@/dane/pomocnicze";
import { type Jezyk, modelu, sciezka } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { Obraz } from "@/components/Obraz";
import { PiktogramOsi } from "@/components/PiktogramOsi";
import { pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

/**
 * Karta bieżnika (element podpisowy ze starej strony): ciemna karta r20 ze światłem w rogu, nazwa i oś u góry,
 * rozmiary, a bieżnik wypełnia dół karty jak w 2023 i jest cięty jej bokami i dolną krawędzią.
 * Część tekstowa ma stałą minimalną wysokość, a bieżnik stały slot przy dole karty, więc w siatce wszystkie
 * bieżniki mają tę samą wielkość i stoją na tej samej wysokości. Górna krawędź zdjęcia (prosto ucięty kadr,
 * w MF4550 i MT3590 z jasnym tłem) wygasa maską. `maly`: wariant do „Inne bieżniki” na stronie modelu.
 * Zdjęcie ma opis (alt), ale nazwę odnośnika daje tylko część tekstowa (aria-labelledby), żeby czytnik ekranu nie
 * czytał modelu i osi dwa razy.
 */
export function KartaBieznika({ m, j, maly = false }: { m: Model; j: Jezyk; maly?: boolean }) {
  const t = slownik(j);
  const osie = osieModelu(m);
  const rozmiary = unikalneRozmiary(m.rozmiary).sort(porzadekRozmiarow);
  const w = wyrozniki(m, j);
  const idTekstu = `karta-${m.slug}`;
  return (
    <Link
      href={sciezka(j, modelu(m.slug))}
      aria-labelledby={idTekstu}
      className="group relative flex h-full flex-col overflow-hidden rounded-karta karta-swiatlo outline-offset-4 transition-colors hover:bg-linia"
    >
      <div id={idTekstu} className={maly ? "min-h-[5.25rem] px-4 pt-4" : "min-h-[13.5rem] px-4 pt-4 sm:min-h-[10rem] sm:px-6 sm:pt-6"}>
        <div className="flex items-start justify-between gap-2">
          <h3 className={`font-black tracking-[0.01em] ${maly ? "text-[1.25rem] leading-none" : "text-nazwa"}`}>
            {m.nazwa}
          </h3>
          {!maly && <PiktogramOsi osie={osie} className="h-auto w-[4.25rem] shrink-0 max-sm:hidden" />}
        </div>
        <p className="mt-1.5 text-maly text-cichy first-letter:uppercase">
          {osie.map((o) => t.os.nazwa[o]).join(", ")}
        </p>
        {/* Telefon: schemat pod nazwą osi (obok „MFT3520” się nie mieści). */}
        {!maly && <PiktogramOsi osie={osie} className="mt-2.5 h-auto w-24 sm:hidden" />}
        {!maly && (
          <ul className="mt-3 text-maly font-bold tabular-nums" aria-label={t.karta.rozmiary}>
            {rozmiary.map((r) => (
              <li key={r}>{pokazRozmiar(r)}</li>
            ))}
          </ul>
        )}
        {!maly && w.length > 0 && <p className="mt-1 text-maly">{w.join(", ")}</p>}
      </div>
      {/* Bieżnik: stały slot przy dole karty. Duża karta: zdjęcie 140 % szerokości karty, od lewej krawędzi i trochę
          ponad slotem (wygaszona góra wchodzi pod tekst), więc bieżnik wypełnia dół karty, a nie tylko prawy dolny
          róg; boki i dół tnie overflow-hidden karty. Mała karta (strona modelu) tak samo jak duża: bieżnik na całą szerokość dołu karty (wcześniej tylko prawy
          dolny róg i pusta górna połowa — przegląd końcowy). */}
      <div className={`relative mt-auto shrink-0 ${maly ? "h-24" : "h-36 sm:h-44 lg:h-48"}`}>
        <Obraz
          nazwa={m.obraz}
          alt={t.model.altBieznika(m.nazwa, osie)}
          sizes={maly ? "16rem" : "(min-width: 76rem) 24rem, (min-width: 64rem) 32vw, 66vw"}
          className={`absolute h-auto max-w-none [mask-image:linear-gradient(to_bottom,transparent,#000_24%)] transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1.5 ${
            maly ? "-top-3 left-[-12%] w-[140%]" : "-top-6 left-[-12%] w-[140%] sm:-top-8 lg:-top-10"
          }`}
        />
      </div>
    </Link>
  );
}
