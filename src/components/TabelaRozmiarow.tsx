import Link from "next/link";
import type { Model, Rozmiar } from "@/dane/typy";
import { OS_NAZWA } from "@/dane/osie";
import { KlasaEU } from "@/components/KlasaEU";
import { rozszyfruj } from "@/dane/indeksy";
import { glebokosc, kotwicaRozmiaru, liczba, pokazRozmiar } from "@/lib/format";

type Wiersz = Rozmiar & { model?: Model };

// Desktop: zwykła tabela; table-fixed + colgroup, żeby kolumny stały równo we wszystkich tabelach obręczy.
// Telefon (poniżej md): wiersz to siatka 4 kolumn z jawnie ustawionymi komórkami:
//   1: rozmiar | model (albo oś)      2–3: indeks z rozszyfrowaniem | oś, masa      4: etykieta UE i głębokość.
// Etykiety komórek z data-l. Role ARIA trzymają semantykę tabeli, gdy CSS zmienia display (Safari ją gubi).
const KOM = "md:py-2.5 md:pr-4 md:align-top";
const ETYK =
  "max-md:before:block max-md:before:text-maly max-md:before:text-cichy max-md:before:content-[attr(data-l)]";
const NBSP = " ";
// Ten sam zapis co rozmiarSlug w src/dane/pomocnicze.ts; atrybuty data-* czyta wstępny filtr na /opony.
const slug = (r: string) => r.toLowerCase().replace(/[/.]/g, "-");

const halasZKlasa = (r: Rozmiar) =>
  r.halas == null ? "–" : `${r.halas}${NBSP}dB${r.klasaHalasu ? `${NBSP}(${r.klasaHalasu})` : ""}`;

/**
 * Tabela rozmiarów. `zModelem` dodaje kolumnę modelu (strona wszystkich rozmiarów), `kotwice` nadaje pierwszemu
 * wierszowi każdego rozmiaru id do linków. Kolumna masy tylko, gdy którykolwiek wiersz ją ma.
 */
export function TabelaRozmiarow({
  wiersze,
  podpis,
  zModelem = false,
  kotwice = false,
}: {
  wiersze: Wiersz[];
  podpis: string;
  zModelem?: boolean;
  kotwice?: boolean;
}) {
  const zMasa = wiersze.some((r) => r.masa != null);
  const byly = new Set<string>();
  return (
    <table
      role="table"
      className="w-full border-collapse text-left tabular-nums max-md:block md:table-fixed md:text-maly"
    >
      <caption className="sr-only">{podpis}</caption>
      <colgroup>
        <col className="md:w-[9.5rem]" />
        {zModelem && <col className="md:w-[6.5rem]" />}
        <col className="md:w-[8.5rem]" />
        <col />
        <col className="md:w-[5.5rem]" />
        <col className="md:w-[7rem]" />
        <col className="md:w-[6rem]" />
        <col className="md:w-[6.5rem]" />
        {zMasa && <col className="md:w-[4.5rem]" />}
      </colgroup>
      <thead role="rowgroup" className="max-md:sr-only">
        <tr role="row" className="border-b border-tekst align-bottom text-maly">
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            Rozmiar
          </th>
          {zModelem && (
            <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
              Model
            </th>
          )}
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            Oś
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            Indeks nośności i&nbsp;prędkości
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            Opór toczenia
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            Przyczepność na mokrym
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 text-right font-bold">
            Hałas (klasa)
          </th>
          <th role="columnheader" scope="col" className={`py-2 text-right font-bold ${zMasa ? "pr-4" : ""}`}>
            Głębokość bieżnika
          </th>
          {zMasa && (
            <th role="columnheader" scope="col" className="py-2 text-right font-bold">
              Masa
            </th>
          )}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block max-md:border-t max-md:border-tekst">
        {wiersze.map((r, i) => {
          const id = kotwice && !byly.has(r.rozmiar) ? kotwicaRozmiaru(r.rozmiar) : undefined;
          byly.add(r.rozmiar);
          const opis = rozszyfruj(r.indeks);
          const brakEU = !r.opor && !r.przyczepnosc && r.halas == null;
          return (
            <tr
              key={i}
              id={id}
              role="row"
              data-wiersz=""
              data-rozmiar={slug(r.rozmiar)}
              data-osie={r.osie.join(" ")}
              className="scroll-mt-4 border-b border-linia last:border-b-0 hover:bg-plyta target:bg-plyta-2 target:outline target:outline-2 target:outline-marka-jasna max-md:grid max-md:grid-cols-4 max-md:gap-x-3 max-md:gap-y-1 max-md:py-3.5 max-md:last:border-b"
            >
              <th
                role="rowheader"
                scope="row"
                className={`${KOM} font-bold whitespace-nowrap max-md:col-span-2 max-md:text-wiekszy`}
              >
                {pokazRozmiar(r.rozmiar)}
                {r.nowosc && <span className="ml-2 align-middle text-maly font-bold text-marka-jasna">nowość</span>}
              </th>
              {zModelem && r.model && (
                <td role="cell" className={`${KOM} whitespace-nowrap max-md:col-span-2 max-md:text-right`}>
                  <Link
                    href={`/opony/${r.model.slug}`}
                    className="-my-2 inline-block py-2 font-black tracking-[0.01em] underline decoration-marka-jasna decoration-2 underline-offset-4 hover:text-marka-jasna max-md:text-wiekszy"
                  >
                    {r.model.nazwa}
                  </Link>
                </td>
              )}
              <td
                role="cell"
                className={`${KOM} max-md:col-span-2 max-md:text-right max-md:text-cichy ${zModelem ? "max-md:col-start-3 max-md:row-start-2" : ""}`}
              >
                {r.osie.map((o) => OS_NAZWA[o]).join(", ")}
              </td>
              <td
                role="cell"
                className={`${KOM} max-md:col-span-2 max-md:col-start-1 max-md:row-span-2 max-md:row-start-2`}
              >
                <span className="font-bold whitespace-nowrap">{r.indeks}</span>
                {r.indeksAlt && <span className="whitespace-nowrap"> ({r.indeksAlt})</span>}
                {opis && <span className="block text-maly text-cichy">{opis}</span>}
              </td>
              {brakEU ? (
                <td
                  role="cell"
                  colSpan={3}
                  className={`${KOM} text-maly text-cichy max-md:col-span-3 max-md:row-start-4 max-md:mt-1`}
                >
                  Prospekt nie podaje etykiety UE.
                </td>
              ) : (
                <>
                  <td role="cell" data-l="Opór" className={`${KOM} max-md:row-start-4 max-md:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.opor} />
                  </td>
                  <td role="cell" data-l="Na mokrym" className={`${KOM} max-md:row-start-4 max-md:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.przyczepnosc} />
                  </td>
                  <td
                    role="cell"
                    data-l="Hałas"
                    className={`${KOM} whitespace-nowrap max-md:row-start-4 max-md:mt-1 md:text-right ${ETYK}`}
                  >
                    {halasZKlasa(r)}
                  </td>
                </>
              )}
              <td
                role="cell"
                data-l="Głębokość"
                className={`whitespace-nowrap max-md:row-start-4 max-md:mt-1 md:py-2.5 md:text-right md:align-top ${zMasa ? "md:pr-4" : ""} ${ETYK}`}
              >
                {glebokosc(r)}
              </td>
              {zMasa && (
                <td
                  role="cell"
                  className={`whitespace-nowrap max-md:col-span-2 max-md:col-start-3 max-md:text-right max-md:text-cichy md:py-2.5 md:text-right md:align-top ${zModelem ? "max-md:row-start-3" : "max-md:row-start-2"}`}
                >
                  <span className="md:hidden">masa </span>
                  {r.masa == null ? "–" : `${liczba(r.masa)}${NBSP}kg`}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
