import Link from "next/link";
import { obrecz, rozmiarSlug, unikalneRozmiary, wszystkieRozmiary } from "@/dane/pomocnicze";
import { cale, pokazRozmiar, porzadekRozmiarow, rozmiarow, zakresObreczy } from "@/lib/format";

/**
 * Rozmiary jako wsunięta płyta r32 ze światłem: pigułki rozmiarów pogrupowane obręczą, każda prowadzi do tabeli
 * z filtrem (/opony?rozmiar=…). Dane z prospektu, liczby liczone z danych.
 */
export function PlytaRozmiarow() {
  const wiersze = wszystkieRozmiary();
  const wszystkie = unikalneRozmiary(wiersze).sort(porzadekRozmiarow);
  const obrecze = [...new Set(wszystkie.map(obrecz))];
  return (
    <section aria-labelledby="rozmiary-t" className="mx-auto max-w-strona px-5 md:px-8">
      <div className="grid gap-x-14 gap-y-8 rounded-plyta plyta-swiatlo-prawe px-6 py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:p-14">
        <div>
          <h2 id="rozmiary-t" className="text-naglowek font-bold">
            Znasz rozmiar?
          </h2>
          <p className="mt-3 max-w-[40ch] text-cichy">
            {rozmiarow(wszystkie.length)} na obręcze {zakresObreczy(wiersze)}. Rozmiar znajdziesz na boku opony,
            np.&nbsp;315/80&nbsp;R22.5. Kliknij go, żeby zobaczyć modele z&nbsp;indeksami i&nbsp;etykietą UE.
          </p>
          <Link
            href="/opony"
            className="mt-7 inline-flex min-h-12 items-center rounded-pigulka border border-linia-mocna px-6 font-bold transition-colors hover:border-tekst"
          >
            Wszystkie rozmiary w&nbsp;tabeli
          </Link>
        </div>
        <div className="space-y-6">
          {obrecze.map((o) => (
            <div key={o}>
              <h3 className="text-maly text-cichy">Obręcz {cale(o)}</h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {wszystkie
                  .filter((r) => obrecz(r) === o)
                  .map((r) => (
                    <li key={r}>
                      <Link
                        href={`/opony?rozmiar=${rozmiarSlug(r)}`}
                        className="inline-flex min-h-11 items-center rounded-pigulka bg-plyta-2 px-4 font-bold tabular-nums ring-1 ring-linia transition-colors ring-inset hover:bg-linia hover:ring-linia-mocna"
                      >
                        {pokazRozmiar(r)}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
