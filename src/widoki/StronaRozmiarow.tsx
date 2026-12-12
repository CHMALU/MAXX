import type { Metadata } from "next";
import { OSIE, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { KatalogRozmiarow } from "@/components/KatalogRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { Obraz } from "@/components/Obraz";
import { type Jezyk, OS_W_ADRESIE, PARAMETRY, ROZMIARY } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { cale, porzadekRozmiarow } from "@/lib/format";
import { metadane } from "@/lib/seo";

const wszystkie = wszystkieRozmiary();
const obrecze = [...new Set(wszystkie.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));

export function metaRozmiary(j: Jezyk): Metadata {
  const t = slownik(j).rozmiary;
  return metadane(j, ROZMIARY, {
    tytul: t.tytul,
    opis: t.opis(obrecze.map((o) => cale(o, j)).join(", ")),
    ogTytul: t.ogTytul,
  });
}

// Filtr z adresu (?rozmiar=…&os=…&obrecz=…, w en i de przetłumaczone nazwy i wartości osi) stosowany przed pierwszym
// malowaniem, żeby tabela nie skakała po hydratacji (CLS). Ukrywa wiersze i grupy przez atrybuty data-* z
// TabelaRozmiarow i KatalogRozmiarow; po hydratacji KatalogRozmiarow usuwa ten styl i filtruje sam.
const filtrWstepny = (j: Jezyk) => {
  const osie = Object.fromEntries(OSIE.map((o) => [OS_W_ADRESIE[j][o], o]));
  return `(function(){var P=${JSON.stringify(PARAMETRY[j])},O=${JSON.stringify(osie)},p=new URLSearchParams(location.search),c=[],r=p.get(P.rozmiar),x=p.get(P.os),o=x&&Object.prototype.hasOwnProperty.call(O,x)?O[x]:null,b=p.get(P.obrecz);
function e(s){return String(s).replace(/[^a-z0-9ąćęłńóśźż.-]/gi,"")}
if(r){c.push('[data-wiersz]:not([data-rozmiar="'+e(r)+'"])','[data-grupa]:not([data-rozmiary~="'+e(r)+'"])')}
if(o){c.push('[data-wiersz]:not([data-osie~="'+e(o)+'"]):not([data-osie~="wszystkie"])','[data-grupa]:not([data-osie~="'+e(o)+'"]):not([data-osie~="wszystkie"])')}
if(b){c.push('[data-grupa]:not([data-obrecz="'+e(b)+'"])')}
if(c.length){var s=document.createElement("style");s.id="filtr-wstepny";s.textContent=c.join(",")+"{display:none!important}";document.head.appendChild(s)}})();`;
};

export function StronaRozmiarow({ j }: { j: Jezyk }) {
  const t = slownik(j);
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
              alt={t.rozmiary.altHali}
              sizes="(min-width: 76rem) 48rem, (min-width: 48rem) 66vw, 92vw"
              priorytet
              className="aspect-[5/2] h-auto w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full"
            />
          </div>
          <div className="relative z-10 pt-6 md:col-span-6 md:col-start-1 md:row-start-1 md:flex md:flex-col md:justify-center md:rounded-plyta md:bg-plyta/95 md:px-10 md:py-10">
            <h1 className="text-tytul font-normal tracking-[-0.005em]">{t.rozmiary.h1}</h1>
            <p className="mt-3 max-w-[44ch] text-cichy md:mt-4 md:text-wiekszy">{t.rozmiary.lead}</p>
          </div>
        </header>
        <div className="mt-8 md:mt-14">
          <script dangerouslySetInnerHTML={{ __html: filtrWstepny(j) }} />
          <KatalogRozmiarow j={j} grupy={grupy} osie={osie} />
          <p className="mt-8 max-w-[70ch] text-maly text-cichy">{t.rozmiary.zrodlo(t.zrodla.danych, t.zrodla.masy)}</p>
        </div>
        <div className="pt-14 md:pt-20">
          <Legenda j={j} />
        </div>
      </div>
      <Kontakt j={j} />
    </>
  );
}
