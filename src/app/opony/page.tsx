import type { Metadata } from "next";
import { OSIE, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { KatalogRozmiarow } from "@/components/KatalogRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { Obraz } from "@/components/Obraz";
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

// Filtr z adresu (?rozmiar=…&os=…&obrecz=…) stosowany przed pierwszym malowaniem, żeby tabela nie skakała po
// hydratacji (CLS). Ukrywa wiersze i grupy przez atrybuty data-* z TabelaRozmiarow i KatalogRozmiarow; po
// hydratacji KatalogRozmiarow usuwa ten styl i filtruje sam.
const FILTR_WSTEPNY = `(function(){var p=new URLSearchParams(location.search),c=[],r=p.get("rozmiar"),o=p.get("os"),b=p.get("obrecz");
function e(s){return String(s).replace(/[^a-z0-9ąćęłńóśźż.-]/gi,"")}
if(r){c.push('[data-wiersz]:not([data-rozmiar="'+e(r)+'"])','[data-grupa]:not([data-rozmiary~="'+e(r)+'"])')}
if(o){c.push('[data-wiersz]:not([data-osie~="'+e(o)+'"]):not([data-osie~="wszystkie"])','[data-grupa]:not([data-osie~="'+e(o)+'"]):not([data-osie~="wszystkie"])')}
if(b){c.push('[data-grupa]:not([data-obrecz="'+e(b)+'"])')}
if(c.length){var s=document.createElement("style");s.id="filtr-wstepny";s.textContent=c.join(",")+"{display:none!important}";document.head.appendChild(s)}})();`;

export default function Rozmiary() {
  const grupy = obrecze.map((o) => ({
    obrecz: o,
    wiersze: wszystkie.filter((r) => obrecz(r.rozmiar) === o).sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar)),
  }));
  const osie = OSIE.filter((os) => wszystkie.some((r) => r.osie.includes(os)));
  return (
    <>
      <div className="mx-auto max-w-strona px-5 md:px-8">
        {/* Nagłówek: kadr z fabryki w ramie r32 po prawej i płyta z tytułem, która zachodzi na jego lewą część,
            wyrównana do górnej i dolnej krawędzi kadru. Telefon: kadr, a pod nim tytuł bez płyty. */}
        <header className="relative mt-3 grid md:mt-4 md:grid-cols-12">
          <div className="relative overflow-hidden rounded-zdjecie md:col-span-8 md:col-start-5 md:row-start-1 md:aspect-[16/9] md:self-stretch md:rounded-plyta">
            <Obraz
              nazwa="fabryka-hala-prasy-opony"
              alt="Hala fabryki producenta: rząd pras wulkanizacyjnych i opony przy linii (kadr z filmu producenta)"
              sizes="(min-width: 76rem) 48rem, (min-width: 48rem) 66vw, 92vw"
              priorytet
              className="aspect-[5/2] h-auto w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full"
            />
          </div>
          <div className="relative z-10 pt-6 md:col-span-6 md:col-start-1 md:row-start-1 md:flex md:flex-col md:justify-center md:rounded-plyta md:bg-plyta/95 md:px-10 md:py-10">
            <h1 className="text-tytul font-normal tracking-[-0.005em]">Rozmiary opon MÄXX</h1>
            <p className="mt-3 max-w-[44ch] text-cichy md:mt-4 md:text-wiekszy">
              Wszystkie opony MÄXX w&nbsp;jednej tabeli. Rozmiar znajdziesz na boku opony, np. 315/80&nbsp;R22.5.
            </p>
          </div>
        </header>
        <div className="mt-8 md:mt-14">
          <script dangerouslySetInnerHTML={{ __html: FILTR_WSTEPNY }} />
          <KatalogRozmiarow grupy={grupy} osie={osie} />
          <p className="mt-8 max-w-[70ch] text-maly text-cichy">
            Źródło danych: {ZRODLO_DANYCH}, MT3590 według prospektu 2024; masa: {ZRODLO_MASY}.
          </p>
        </div>
        <div className="pt-14 md:pt-20">
          <Legenda />
        </div>
      </div>
      <Kontakt />
    </>
  );
}
