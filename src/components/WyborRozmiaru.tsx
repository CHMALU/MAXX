import { obrecz, unikalneRozmiary, wszystkieRozmiary } from "@/dane/pomocnicze";
import { type Jezyk, PARAMETRY, ROZMIARY, rozmiarSlug, sciezka } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { cale, pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

/**
 * Wybór rozmiaru w pierwszym ekranie: pigułka z polem i przyciskiem, zwykły formularz GET do /opony?rozmiar=…
 * (/en/tyres?size=…, /de/reifen?groesse=…; działa bez JS; filtr na liście czyta parametr). Rozmiary z danych,
 * pogrupowane obręczą.
 */
export function WyborRozmiaru({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const wszystkie = unikalneRozmiary(wszystkieRozmiary()).sort(porzadekRozmiarow);
  const obrecze = [...new Set(wszystkie.map(obrecz))];
  return (
    <form
      action={sciezka(j, ROZMIARY)}
      method="get"
      className="mx-auto flex w-full max-w-[26rem] items-center gap-1.5 rounded-pigulka border border-linia-mocna bg-plyta-2 p-1.5 focus-within:border-tekst"
    >
      <label htmlFor="rozmiar" className="sr-only">
        {t.wyborRozmiaru.etykieta}
      </label>
      <select
        id="rozmiar"
        name={PARAMETRY[j].rozmiar}
        required
        defaultValue=""
        className="strzalka min-h-11 min-w-0 flex-1 cursor-pointer rounded-pigulka bg-plyta-2 pl-4 text-left tabular-nums outline-offset-1"
      >
        <option value="" disabled>
          {t.wyborRozmiaru.podpowiedz}
        </option>
        {obrecze.map((o) => (
          <optgroup key={o} label={t.obrecz(cale(o, j))}>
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
        {t.wyborRozmiaru.pokaz}
      </button>
    </form>
  );
}
