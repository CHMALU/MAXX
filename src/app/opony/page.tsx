import type { Metadata } from "next";
import { OSIE, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { KatalogRozmiarow } from "@/components/KatalogRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { cale, porzadekRozmiarow } from "@/lib/format";
import { ZRODLO_DANYCH, ZRODLO_MASY } from "@/lib/strona";

const wszystkie = wszystkieRozmiary();
const obrecze = [...new Set(wszystkie.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));

export const metadata: Metadata = {
  title: "Rozmiary opon ciężarowych",
  description: `Wszystkie rozmiary opon ciężarowych MÄXX w jednej tabeli: obręcze ${obrecze.map(cale).join(", ")}, oś, indeksy nośności, głębokość bieżnika i etykieta UE.`,
  alternates: { canonical: "/opony" },
  openGraph: { url: "/opony", title: "Rozmiary opon ciężarowych MÄXX" },
};

export default function Rozmiary() {
  const grupy = obrecze.map((o) => ({
    obrecz: o,
    wiersze: wszystkie.filter((r) => obrecz(r.rozmiar) === o).sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar)),
  }));
  const osie = OSIE.filter((os) => wszystkie.some((r) => r.osie.includes(os)));
  return (
    <>
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <div className="pt-10 pb-6 md:pt-14">
          <h1 className="szeroki text-tytul leading-[1.02] font-semibold tracking-[-0.02em]">Rozmiary opon MÄXX</h1>
          <p className="mt-4 max-w-[60ch] text-wiekszy">
            Wszystkie opony MÄXX w&nbsp;jednej tabeli. Rozmiar znajdziesz na boku opony, np. 315/80&nbsp;R22.5.
          </p>
          <p className="mt-2 max-w-[70ch] text-maly text-cichy">
            Źródło danych: {ZRODLO_DANYCH}, MT3590 według prospektu 2024; masa: {ZRODLO_MASY}.
          </p>
        </div>
        <KatalogRozmiarow grupy={grupy} osie={osie} />
        <div className="mt-12 border-t border-linia py-10">
          <Legenda />
        </div>
      </div>
      <Kontakt />
    </>
  );
}
