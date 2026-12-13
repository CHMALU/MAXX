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
import { bezLamaniaMarki } from "@/lib/marka";

const wszystkie = wszystkieRozmiary();
const obrecze = [...new Set(wszystkie.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));

export function metaRozmiary(j: Jezyk): Metadata {
  const t = slownik(j).rozmiary;
  return metadane(j, ROZMIARY, {
    tytul: t.tytul,
    opis: t.opis(obrecze.map((o) => cale(o, j))),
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
        {/* Nagłówek (od md): jedna płyta r32 ze światłem w rogu; kadr z fabryki zajmuje prawe 2/3 (md: połowę) i wygasa maską
            w stronę tytułu, więc nie ma krawędzi zdjęcia ani półprzezroczystej płyty nad nim. Tytuł stoi na samej
            płycie (pod tekstem zdjęcie jest w pełni wygaszone). Telefon: kadr r16, a pod nim tytuł bez płyty. */}
        <header className="relative mt-3 md:mt-4 md:flex md:aspect-[8/3] md:overflow-hidden md:rounded-plyta md:plyta-swiatlo">
          <div className="relative overflow-hidden rounded-zdjecie md:absolute md:inset-y-0 md:right-0 md:w-1/2 md:rounded-none lg:w-2/3 md:[mask-image:linear-gradient(to_right,transparent_18%,#000_62%)]">
            <Obraz
              nazwa="fabryka-hala-prasy-opony"
              alt={t.rozmiary.altHali}
              sizes="(min-width: 76rem) 48rem, (min-width: 64rem) 64vw, (min-width: 48rem) 46vw, 92vw"
              priorytet
              className="aspect-[5/2] h-auto w-full object-cover md:aspect-auto md:h-full"
            />
          </div>
          <div className="relative pt-6 md:flex md:w-3/5 md:flex-col md:justify-center md:px-10 md:py-10 lg:w-1/2">
            <h1 className="text-tytul font-normal tracking-[-0.005em]">{bezLamaniaMarki(t.rozmiary.h1)}</h1>
            <p className="mt-3 max-w-[44ch] text-cichy md:mt-4 md:text-wiekszy">{bezLamaniaMarki(t.rozmiary.lead)}</p>
          </div>
        </header>
        <div className="mt-8 md:mt-14">
          <script dangerouslySetInnerHTML={{ __html: filtrWstepny(j) }} />
          <KatalogRozmiarow j={j} grupy={grupy} osie={osie} />
          <p className="mt-8 max-w-[70ch] text-maly text-cichy">{bezLamaniaMarki(t.rozmiary.zrodlo(t.zrodla.danych, t.zrodla.masy))}</p>
        </div>
        <div className="pt-14 md:pt-20">
          <Legenda j={j} />
        </div>
      </div>
      <Kontakt j={j} />
    </>
  );
}
