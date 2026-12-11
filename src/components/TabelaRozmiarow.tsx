import Link from "next/link";
import type { Model, Rozmiar } from "@/dane/typy";
import { OS_NAZWA } from "@/dane/osie";
import { KlasaEU } from "@/components/KlasaEU";
import { rozszyfruj } from "@/dane/indeksy";
import { glebokosc, kotwicaRozmiaru, liczba, pokazRozmiar } from "@/lib/format";

type Wiersz = Rozmiar & { model?: Model };

// Na telefonie (poniżej md) ta sama tabela układa każdy wiersz w siatkę 4 kolumn; etykiety komórek
// z atrybutu data-l. Role ARIA trzymają semantykę tabeli, gdy CSS zmienia display (Safari ją gubi).
const KOM = "md:py-2.5 md:pr-4 md:align-top";
const ETYK =
  "max-md:before:block max-md:before:text-maly max-md:before:text-cichy max-md:before:content-[attr(data-l)]";
const NBSP = " ";

const halasZKlasa = (r: Rozmiar) =>
  r.halas == null ? "–" : `${r.halas}${NBSP}dB${r.klasaHalasu ? `${NBSP}(${r.klasaHalasu})` : ""}`;

/**
 * Tabela rozmiarów. `zModelem` dodaje kolumnę modelu (strona wszystkich rozmiarów), `kotwice` nadaje pierwszemu
 * wierszowi każdego rozmiaru id do linków ze strony głównej. Kolumna masy tylko, gdy którykolwiek wiersz ją ma.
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
      className="w-full border-collapse text-left text-tabela tabular-nums max-md:block md:table-fixed"
    >
      <caption className="sr-only">{podpis}</caption>
      <colgroup>
        <col className="md:w-[10rem]" />
        {zModelem && <col className="md:w-[7rem]" />}
        <col className="md:w-[9rem]" />
        <col />
        <col className="md:w-[6.5rem]" />
        <col className="md:w-[8rem]" />
        <col className="md:w-[7rem]" />
        <col className="md:w-[7.5rem]" />
        {zMasa && <col className="md:w-[5rem]" />}
      </colgroup>
      <thead role="rowgroup" className="max-md:sr-only">
        <tr role="row" className="border-b-2 border-tekst align-bottom text-maly font-semibold">
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Rozmiar
          </th>
          {zModelem && (
            <th role="columnheader" scope="col" className="py-2 pr-4">
              Model
            </th>
          )}
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Oś
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Indeks nośności i&nbsp;prędkości
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Opór toczenia
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Przyczepność na mokrym
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 text-right">
            Hałas (klasa)
          </th>
          <th role="columnheader" scope="col" className={`py-2 text-right ${zMasa ? "pr-4" : ""}`}>
            Głębokość bieżnika
          </th>
          {zMasa && (
            <th role="columnheader" scope="col" className="py-2 text-right">
              Masa
            </th>
          )}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block max-md:border-t-2 max-md:border-tekst">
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
              className="scroll-mt-36 border-b border-linia last:border-b-0 target:bg-marka/5 hover:bg-tlo-2 max-md:grid max-md:grid-cols-4 max-md:gap-x-3 max-md:gap-y-1.5 max-md:py-3.5 max-md:last:border-b"
            >
              <th
                role="rowheader"
                scope="row"
                className={`${KOM} font-semibold whitespace-nowrap max-md:col-span-2 max-md:text-wiekszy`}
              >
                {pokazRozmiar(r.rozmiar)}
                {r.nowosc && <span className="ml-2 align-middle text-maly font-semibold text-marka">nowość</span>}
              </th>
              {zModelem && r.model && (
                <td role="cell" className={`${KOM} whitespace-nowrap max-md:col-span-2 max-md:text-right`}>
                  <Link href={`/opony/${r.model.slug}`} className="szeroki font-semibold text-marka hover:underline">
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
                className={`${KOM} ${zModelem ? "max-md:col-span-2 max-md:col-start-1 max-md:row-start-2" : "max-md:col-span-4"}`}
              >
                <span className="font-medium whitespace-nowrap">{r.indeks}</span>
                {r.indeksAlt && <span className="whitespace-nowrap"> ({r.indeksAlt})</span>}
                {opis && <span className="block text-maly text-cichy">{opis}</span>}
              </td>
              {brakEU ? (
                <td role="cell" colSpan={3} className={`${KOM} text-maly text-cichy max-md:col-span-3 max-md:mt-1`}>
                  Prospekt nie podaje etykiety UE.
                </td>
              ) : (
                <>
                  <td role="cell" data-l="Opór" className={`${KOM} max-md:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.opor} />
                  </td>
                  <td role="cell" data-l="Na mokrym" className={`${KOM} max-md:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.przyczepnosc} />
                  </td>
                  <td
                    role="cell"
                    data-l="Hałas"
                    className={`${KOM} whitespace-nowrap max-md:mt-1 md:text-right ${ETYK}`}
                  >
                    {halasZKlasa(r)}
                  </td>
                </>
              )}
              <td
                role="cell"
                data-l="Głębokość"
                className={`whitespace-nowrap max-md:mt-1 md:py-2.5 md:text-right md:align-top ${zMasa ? "md:pr-4" : ""} ${ETYK}`}
              >
                {glebokosc(r)}
              </td>
              {zMasa && (
                <td
                  role="cell"
                  data-l="Masa"
                  className={`whitespace-nowrap max-md:mt-1 md:py-2.5 md:text-right md:align-top ${ETYK}`}
                >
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
