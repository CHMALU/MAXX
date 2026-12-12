import Link from "next/link";
import type { Model } from "@/dane/typy";
import { OS_NAZWA, osieModelu, unikalneRozmiary, wyrozniki } from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

/**
 * Karta bieżnika (element podpisowy ze starej strony): ciemna karta r20 ze światłem w rogu, nazwa i oś u góry,
 * rozmiary, a bieżnik wychodzi z dolnej części karty i jest cięty jej prawą i dolną krawędzią.
 * `maly`: wariant do „Inne bieżniki” na stronie modelu.
 */
export function KartaBieznika({ m, maly = false }: { m: Model; maly?: boolean }) {
  const osie = osieModelu(m);
  const rozmiary = unikalneRozmiary(m.rozmiary).sort(porzadekRozmiarow);
  const w = wyrozniki(m);
  return (
    <Link
      href={`/opony/${m.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-karta karta-swiatlo outline-offset-4 transition-colors hover:bg-linia"
    >
      <div className={maly ? "px-4 pt-4" : "px-4 pt-4 sm:px-6 sm:pt-6"}>
        <h3 className={`font-black tracking-[0.01em] ${maly ? "text-[1.25rem] leading-none" : "text-nazwa"}`}>
          {m.nazwa}
        </h3>
        <p className="mt-1.5 text-maly text-cichy first-letter:uppercase">
          {osie.map((o) => OS_NAZWA[o]).join(", ")}
        </p>
        {!maly && (
          <ul className="mt-3 text-maly font-bold tabular-nums" aria-label="Rozmiary">
            {rozmiary.map((r) => (
              <li key={r}>{pokazRozmiar(r)}</li>
            ))}
          </ul>
        )}
        {!maly && w.length > 0 && <p className="mt-1 text-maly">{w.join(", ")}</p>}
      </div>
      {/* Bieżnik: zaraz pod tekstem, od 14 % szerokości w prawo i w dół, poza krawędzie karty (overflow-hidden
          je tnie). Strefa rośnie z wysokością karty w rzędzie, więc nie zostaje puste pole nad bieżnikiem. */}
      <div className={`relative flex-1 ${maly ? "min-h-28" : "min-h-36 sm:min-h-44 lg:min-h-52"}`}>
        <Obraz
          nazwa={m.obraz}
          alt=""
          sizes={maly ? "12rem" : "(min-width: 76rem) 19rem, (min-width: 64rem) 24vw, 48vw"}
          className={`absolute top-3 left-[14%] h-auto w-[108%] max-w-none transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1.5 ${
            maly ? "" : "sm:top-4"
          }`}
        />
      </div>
    </Link>
  );
}
