import { MODELE } from "@/dane/modele";
import { obrecz, unikalneRozmiary, wszystkieRozmiary } from "@/dane/pomocnicze";
import { type Jezyk, PARAMETRY, ROZMIARY, rozmiarSlug, sciezka } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { PoleRozmiaru } from "@/components/PoleRozmiaru";
import { cale, pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

/**
 * Wybór rozmiaru w pierwszym ekranie: zwykły formularz GET do /opony?rozmiar=… (/en/tyres?size=…,
 * /de/reifen?groesse=…; działa bez JS; filtr na liście czyta parametr). Rozmiary i liczba bieżników z danych.
 */
export function WyborRozmiaru({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const wszystkie = unikalneRozmiary(wszystkieRozmiary()).sort(porzadekRozmiarow);
  const ile = (r: string) => MODELE.filter((m) => m.rozmiary.some((x) => x.rozmiar === r)).length;
  return (
    <form action={sciezka(j, ROZMIARY)} method="get" className="w-full max-w-[36rem]">
      <PoleRozmiaru
        parametr={PARAMETRY[j].rozmiar}
        etykieta={t.wyborRozmiaru.etykieta}
        podpowiedz={t.wyborRozmiaru.podpowiedz}
        pokaz={t.wyborRozmiaru.pokaz}
        grupy={[...new Set(wszystkie.map(obrecz))].map((o) => ({
          etykieta: t.obrecz(cale(o, j)),
          rozmiary: wszystkie
            .filter((r) => obrecz(r) === o)
            .map((r) => ({ slug: rozmiarSlug(r), napis: pokazRozmiar(r), pokaz: t.wyborRozmiaru.pokazIle(ile(r)) })),
        }))}
      />
    </form>
  );
}
