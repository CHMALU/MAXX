import { obrecz, rozmiarSlug, unikalneRozmiary, wszystkieRozmiary } from "@/dane/pomocnicze";
import { cale, pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

/**
 * Wybór rozmiaru w pierwszym ekranie: pigułka z polem i przyciskiem, zwykły formularz GET do /opony?rozmiar=…
 * (działa bez JS; filtr na /opony czyta parametr). Rozmiary z danych, pogrupowane obręczą.
 */
export function WyborRozmiaru() {
  const wszystkie = unikalneRozmiary(wszystkieRozmiary()).sort(porzadekRozmiarow);
  const obrecze = [...new Set(wszystkie.map(obrecz))];
  return (
    <form
      action="/opony"
      method="get"
      className="mx-auto flex w-full max-w-[26rem] items-center gap-1.5 rounded-pigulka border border-linia-mocna bg-plyta-2 p-1.5 focus-within:border-tekst"
    >
      <label htmlFor="rozmiar" className="sr-only">
        Rozmiar z&nbsp;boku opony
      </label>
      <select
        id="rozmiar"
        name="rozmiar"
        required
        defaultValue=""
        className="strzalka min-h-11 min-w-0 flex-1 cursor-pointer rounded-pigulka bg-plyta-2 pl-4 text-left tabular-nums outline-offset-1"
      >
        <option value="" disabled>
          Rozmiar z&nbsp;boku opony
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
      <button
        type="submit"
        className="min-h-11 shrink-0 rounded-pigulka bg-marka px-6 font-bold text-bialy transition-colors hover:bg-marka-hover"
      >
        Pokaż
      </button>
    </form>
  );
}
