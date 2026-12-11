import Link from "next/link";
import { MODELE } from "@/dane/modele";
import { OSIE, OS_ID, OS_NAZWA, osieModelu, unikalneRozmiary, wyrozniki } from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { odmiana, pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

/**
 * Przegląd osi (element podpisowy, jak „Achsübersicht” w prospekcie producenta): pas na każdą oś, w nim
 * bieżniki w identycznym kadrze z rozmiarami i wyróżnikami z danych. Model na kilka osi jest w każdym swoim pasie.
 */
export function PrzegladOsi() {
  const pasy = OSIE.map((os) => ({ os, modele: MODELE.filter((m) => osieModelu(m).includes(os)) })).filter(
    (p) => p.modele.length,
  );
  return (
    <div className="space-y-10 md:space-y-14">
      {pasy.map(({ os, modele }, pi) => (
        <section key={os} id={OS_ID[os]} aria-labelledby={`os-${OS_ID[os]}`} className="scroll-mt-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-tekst pb-2">
            <h2 id={`os-${OS_ID[os]}`} className="text-naglowek font-semibold first-letter:uppercase">
              {OS_NAZWA[os]}
            </h2>
            <p className="text-cichy">{odmiana(modele.length, ["bieżnik", "bieżniki", "bieżników"])}</p>
          </div>
          <ul className="grid grid-cols-3 gap-x-3 gap-y-6 pt-4 sm:gap-x-5 lg:grid-cols-7">
            {modele.map((m, i) => {
              const rozmiary = unikalneRozmiary(m.rozmiary.filter((r) => r.osie.includes(os))).sort(porzadekRozmiarow);
              const w = wyrozniki(m);
              return (
                <li key={m.slug}>
                  <Link href={`/opony/${m.slug}`} className="group block">
                    <div className="aspect-square overflow-hidden bg-tlo-2">
                      <Obraz
                        nazwa={m.obraz}
                        alt={`Bieżnik opony MÄXX ${m.nazwa}`}
                        sizes="(min-width: 76rem) 10rem, (min-width: 64rem) 13vw, 30vw"
                        priorytet={pi === 0 && i < 7}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="szeroki mt-2 block font-semibold text-marka group-hover:underline sm:text-wiekszy">
                      {m.nazwa}
                    </span>
                  </Link>
                  <ul className="mt-0.5 text-maly tabular-nums" aria-label={`Rozmiary ${m.nazwa}`}>
                    {rozmiary.map((r) => (
                      <li key={r}>{pokazRozmiar(r)}</li>
                    ))}
                  </ul>
                  {w.length > 0 && <p className="mt-1 text-maly text-cichy">{w.join(", ")}</p>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
