import Link from "next/link";
import { obrecz, rozmiarSlug, unikalneRozmiary, wszystkieRozmiary } from "@/dane/pomocnicze";
import { cale, pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

/**
 * Wybór rozmiaru: zwykły formularz GET do /opony?rozmiar=… (działa bez JS; filtr na /opony czyta parametr).
 * Rozmiary z danych, pogrupowane obręczą.
 */
export function WyborRozmiaru() {
  const wszystkie = unikalneRozmiary(wszystkieRozmiary()).sort(porzadekRozmiarow);
  const obrecze = [...new Set(wszystkie.map(obrecz))];
  return (
    <form action="/opony" method="get" className="w-full max-w-md">
      <label htmlFor="rozmiar" className="block font-semibold">
        Rozmiar z&nbsp;boku opony
      </label>
      <div className="mt-2 flex gap-2">
        <select
          id="rozmiar"
          name="rozmiar"
          required
          defaultValue=""
          className="min-h-12 min-w-0 flex-1 border border-linia-mocna bg-bialy px-3 tabular-nums hover:border-tekst"
        >
          <option value="" disabled>
            wybierz rozmiar
          </option>
          {obrecze.map((o) => (
            <optgroup key={o} label={`Obręcz ${cale(o)}`}>
              {wszystkie
                .filter((r) => obrecz(r) === o)
                .map((r) => (
                  <option key={r} value={rozmiarSlug(r)}>
                    {pokazRozmiar(r)}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <button type="submit" className="min-h-12 bg-marka px-5 font-semibold text-bialy hover:bg-marka-ciemna">
          Pokaż
        </button>
      </div>
      <p className="mt-2 text-maly text-cichy">
        Albo{" "}
        <Link href="/opony" className="underline underline-offset-2 hover:text-tekst">
          wszystkie rozmiary w&nbsp;tabeli
        </Link>
        .
      </p>
    </form>
  );
}
