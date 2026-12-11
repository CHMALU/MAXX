import Link from "next/link";
import type { Os } from "@/dane/typy";
import { MODELE } from "@/dane/modele";
import { OSIE, OS_NAZWA, osieModelu } from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { odmiana, rozmiarow, zakresObreczy } from "@/lib/format";

/**
 * Przegląd osi (element podpisowy, jak „Achsübersicht” w prospekcie producenta): pas na każdą oś, w nim
 * bieżniki w identycznym kadrze. Model na kilka osi występuje w każdym swoim pasie.
 */
export function PrzegladOsi() {
  const pasy = OSIE.map((os) => ({ os, modele: MODELE.filter((m) => osieModelu(m).includes(os)) })).filter(
    (p) => p.modele.length,
  );
  return (
    <div className="space-y-12">
      {pasy.map(({ os, modele }, pi) => (
        <section key={os} aria-labelledby={`os-${os}`} className="border-t-2 border-tekst pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id={`os-${os}`} className="text-naglowek font-semibold first-letter:uppercase">
              {OS_NAZWA[os as Os]}
            </h3>
            <p className="text-cichy">{odmiana(modele.length, ["bieżnik", "bieżniki", "bieżników"])}</p>
          </div>
          <ul className="mt-5 grid grid-cols-3 border-t border-l border-linia lg:grid-cols-5">
            {modele.map((m, i) => (
              <li key={m.slug} className="border-r border-b border-linia">
                <Link href={`/opony/${m.slug}`} className="group block p-2 pb-3 hover:bg-bialy sm:p-3 sm:pb-4">
                  <div className="aspect-square overflow-hidden bg-tlo-2">
                    <Obraz
                      nazwa={m.obraz}
                      alt={`Bieżnik opony MÄXX ${m.nazwa}`}
                      sizes="(min-width: 64rem) 14rem, 30vw"
                      priorytet={pi === 0 && i < 5}
                      className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="szeroki mt-2 block font-semibold text-marka group-hover:underline sm:mt-3 sm:text-wiekszy">
                    {m.nazwa}
                  </span>
                  <span className="block text-maly text-cichy">
                    {rozmiarow(m.rozmiary)}
                    <span className="max-sm:hidden">, {zakresObreczy(m.rozmiary)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
