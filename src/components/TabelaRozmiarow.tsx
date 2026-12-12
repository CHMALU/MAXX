import Link from "next/link";
import type { Model, Rozmiar } from "@/dane/typy";
import { KlasaEU } from "@/components/KlasaEU";
import { rozszyfruj } from "@/dane/indeksy";
import { type Jezyk, modelu, rozmiarSlug, sciezka } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { glebokosc, kotwicaRozmiaru, liczba, pokazRozmiar } from "@/lib/format";

type Wiersz = Rozmiar & { model?: Model };

// Od lg (1024 px): zwykła tabela; table-fixed + colgroup, żeby kolumny stały równo we wszystkich tabelach obręczy.
// Szerokości kolumn dobrane pod najdłuższe nagłówki (de „Roll-/widerstand”, „Rollgeräusch (Klasse)”, pl „Przyczepność”)
// tak, żeby na 1024 px kolumna indeksu miała jeszcze ok. 136 px (de „Geschwindigkeits-/index”); nagłówki najwyżej
// w dwóch liniach. Węższe ekrany (telefon, tablet poniżej lg): wiersz to siatka 4 kolumn z jawnie ustawionymi komórkami:
//   1: rozmiar | model (albo oś)      2–3: indeks z rozszyfrowaniem | oś, masa      4: etykieta UE i głębokość.
// Etykiety komórek z data-l. Role ARIA trzymają semantykę tabeli, gdy CSS zmienia display (Safari ją gubi).
const KOM = "lg:py-2.5 lg:pr-4 lg:align-top";
// Etykieta nad wartością (telefon). Długie etykiety (de „Roll-/widerstand”) mają dwie linie: komórka jest kolumną
// flex rozciągniętą na wysokość wiersza, wartość stoi przy dole, więc wartości w rzędzie są na jednej linii.
const ETYK =
  "max-lg:flex max-lg:flex-col max-lg:justify-between max-lg:before:block max-lg:before:whitespace-normal max-lg:before:text-maly max-lg:before:text-cichy max-lg:before:content-[attr(data-l)]";
const NBSP = " ";

const halasZKlasa = (r: Rozmiar) =>
  r.halas == null ? "–" : `${r.halas}${NBSP}dB${r.klasaHalasu ? `${NBSP}(${r.klasaHalasu})` : ""}`;

/**
 * Tabela rozmiarów. `zModelem` dodaje kolumnę modelu (strona wszystkich rozmiarów), `kotwice` nadaje pierwszemu
 * wierszowi każdego rozmiaru id do linków. Kolumna masy tylko, gdy którykolwiek wiersz ją ma.
 */
export function TabelaRozmiarow({
  j,
  wiersze,
  podpis,
  zModelem = false,
  kotwice = false,
}: {
  j: Jezyk;
  wiersze: Wiersz[];
  podpis: string;
  zModelem?: boolean;
  kotwice?: boolean;
}) {
  const t = slownik(j);
  const k = t.tabela;
  const zMasa = wiersze.some((r) => r.masa != null);
  const byly = new Set<string>();
  return (
    <table
      role="table"
      className="w-full border-collapse text-left tabular-nums max-lg:block lg:table-fixed lg:text-maly"
    >
      <caption className="sr-only">{podpis}</caption>
      <colgroup>
        <col className="lg:w-[9.5rem]" />
        {zModelem && <col className="lg:w-[5rem]" />}
        <col className="lg:w-[7.5rem]" />
        <col />
        <col className="lg:w-[6rem]" />
        <col className="lg:w-[6.5rem]" />
        <col className="lg:w-[6.5rem]" />
        <col className="lg:w-[6rem]" />
        {zMasa && <col className="lg:w-[4.5rem]" />}
      </colgroup>
      <thead role="rowgroup" className="max-lg:sr-only">
        <tr role="row" className="border-b border-tekst align-bottom text-maly">
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            {k.rozmiar}
          </th>
          {zModelem && (
            <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
              {k.model}
            </th>
          )}
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            {k.os}
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            {k.indeks}
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            {k.opor}
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 font-bold">
            {k.przyczepnosc}
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 text-right font-bold">
            {k.halas}
          </th>
          <th role="columnheader" scope="col" className={`py-2 text-right font-bold ${zMasa ? "pr-4" : ""}`}>
            {k.glebokosc}
          </th>
          {zMasa && (
            <th role="columnheader" scope="col" className="py-2 text-right font-bold">
              {k.masa}
            </th>
          )}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-lg:block max-lg:border-t max-lg:border-tekst">
        {wiersze.map((r, i) => {
          const id = kotwice && !byly.has(r.rozmiar) ? kotwicaRozmiaru(r.rozmiar) : undefined;
          byly.add(r.rozmiar);
          const opis = rozszyfruj(r.indeks, j);
          const brakEU = !r.opor && !r.przyczepnosc && r.halas == null;
          return (
            <tr
              key={i}
              id={id}
              role="row"
              data-wiersz=""
              data-rozmiar={rozmiarSlug(r.rozmiar)}
              data-osie={r.osie.join(" ")}
              className="scroll-mt-4 border-b border-linia last:border-b-0 hover:bg-plyta target:bg-plyta-2 target:outline target:outline-2 target:outline-marka-jasna max-lg:grid max-lg:grid-cols-4 max-lg:gap-x-3 max-lg:gap-y-1 max-lg:py-3.5 max-lg:last:border-b"
            >
              <th
                role="rowheader"
                scope="row"
                className={`${KOM} font-bold whitespace-nowrap max-lg:col-span-2 max-lg:text-wiekszy`}
              >
                {pokazRozmiar(r.rozmiar)}
                {r.nowosc && <span className="ml-2 align-middle text-maly font-bold text-marka-jasna">{k.nowosc}</span>}
              </th>
              {zModelem && r.model && (
                <td role="cell" className={`${KOM} whitespace-nowrap max-lg:col-span-2 max-lg:text-right`}>
                  <Link
                    href={sciezka(j, modelu(r.model.slug))}
                    className="-my-2 inline-block py-2 font-black tracking-[0.01em] underline decoration-marka-jasna decoration-2 underline-offset-4 hover:text-marka-jasna max-lg:text-wiekszy"
                  >
                    {r.model.nazwa}
                  </Link>
                </td>
              )}
              <td
                role="cell"
                className={`${KOM} max-lg:col-span-2 max-lg:text-right max-lg:text-cichy ${zModelem ? "max-lg:col-start-3 max-lg:row-start-2" : ""}`}
              >
                {r.osie.map((o) => t.os.nazwa[o]).join(", ")}
              </td>
              <td
                role="cell"
                className={`${KOM} max-lg:col-span-2 max-lg:col-start-1 max-lg:row-span-2 max-lg:row-start-2`}
              >
                <span className="font-bold whitespace-nowrap">{r.indeks}</span>
                {/* Spacja poza nowrap: w wąskiej kolumnie (1024 px) drugi indeks przechodzi do nowej linii. */}
                {r.indeksAlt && (
                  <>
                    {" "}
                    <span className="whitespace-nowrap">({r.indeksAlt})</span>
                  </>
                )}
                {opis && <span className="block text-maly text-cichy">{opis}</span>}
              </td>
              {brakEU ? (
                <td
                  role="cell"
                  colSpan={3}
                  className={`${KOM} text-maly text-cichy max-lg:col-span-3 max-lg:row-start-4 max-lg:mt-1`}
                >
                  {k.brakEU}
                </td>
              ) : (
                <>
                  <td role="cell" data-l={k.krotko.opor} className={`${KOM} max-lg:row-start-4 max-lg:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.opor} brak={k.brakDanych} />
                  </td>
                  <td role="cell" data-l={k.krotko.przyczepnosc} className={`${KOM} max-lg:row-start-4 max-lg:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.przyczepnosc} brak={k.brakDanych} />
                  </td>
                  <td
                    role="cell"
                    data-l={k.krotko.halas}
                    className={`${KOM} whitespace-nowrap max-lg:row-start-4 max-lg:mt-1 lg:text-right ${ETYK}`}
                  >
                    {halasZKlasa(r)}
                  </td>
                </>
              )}
              <td
                role="cell"
                data-l={k.krotko.glebokosc}
                className={`whitespace-nowrap max-lg:row-start-4 max-lg:mt-1 lg:py-2.5 lg:text-right lg:align-top ${zMasa ? "lg:pr-4" : ""} ${ETYK}`}
              >
                {glebokosc(r, j)}
              </td>
              {zMasa && (
                <td
                  role="cell"
                  className={`whitespace-nowrap max-lg:col-span-2 max-lg:col-start-3 max-lg:text-right max-lg:text-cichy lg:py-2.5 lg:text-right lg:align-top ${zModelem ? "max-lg:row-start-3" : "max-lg:row-start-2"}`}
                >
                  <span className="lg:hidden">{k.masaTel}</span>
                  {r.masa == null ? "–" : `${liczba(r.masa, j)}${NBSP}kg`}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
