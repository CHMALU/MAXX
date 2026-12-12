import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELE } from "@/dane/modele";
import {
  BIEZNIKOWANIE,
  OS_ID,
  OS_NAZWA,
  model as znajdz,
  osieModelu,
  osieNa,
  unikalneRozmiary,
  wyrozniki,
  zakresGlebokosci,
} from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { KartaBieznika } from "@/components/KartaBieznika";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { pokazRozmiar, porzadekRozmiarow, pozycji, rozmiarow, zakresObreczy } from "@/lib/format";
import { sierotki } from "@/lib/typografia";
import { IMPORTER, STRONA, ZRODLO_DANYCH, ZRODLO_MASY } from "@/lib/strona";

export const dynamicParams = false;
export const generateStaticParams = () => MODELE.map((m) => ({ model: m.slug }));

type Props = { params: Promise<{ model: string }> };

// Parametry z długą wartością: na telefonie na całą szerokość płyty, reszta w dwóch kolumnach.
const DLUGIE = new Set(["Osie", "Rozmiary", "Rozmiar", "Pogłębianie bieżnika", "Bieżnikowanie", "Nośność"]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = znajdz((await params).model);
  if (!m) return {};
  const opis = `MÄXX ${m.nazwa}: opona ciężarowa na ${osieNa(osieModelu(m))}${m.zastosowanie ? ` ${m.zastosowanie}` : ""}. ${rozmiarow(m.rozmiary)} (${zakresObreczy(m.rozmiary)}) z indeksami, głębokością bieżnika i etykietą UE.`;
  return {
    title: `${m.nazwa}, opona na ${osieNa(osieModelu(m))}`,
    description: opis,
    alternates: { canonical: `/opony/${m.slug}` },
    openGraph: { title: `MÄXX ${m.nazwa}`, description: opis, url: `/opony/${m.slug}`, images: [`/og/${m.slug}.jpg`] },
  };
}

export default async function StronaModelu({ params }: Props) {
  const m = znajdz((await params).model);
  if (!m) notFound();
  const osie = osieModelu(m);
  const wiersze = [...m.rozmiary].sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar));
  const rozmiary = unikalneRozmiary(wiersze);
  const glebokosc = zakresGlebokosci(m);
  const oznaczenia = [wiersze.every((r) => r.mPlusS) && "M+S", wiersze.every((r) => r.pmsf) && "3PMSF"].filter(Boolean);
  const inne = MODELE.filter((x) => x.slug !== m.slug && osieModelu(x).some((o) => osie.includes(o)));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `MÄXX ${m.nazwa}`,
    brand: { "@type": "Brand", name: "MÄXX" },
    category: "Opony ciężarowe",
    image: `${STRONA.url}/obrazy/${m.obraz}-640.webp`,
    url: `${STRONA.url}/opony/${m.slug}`,
  };

  // Karta danych: parametry jako tabela nazwa–wartość (jak w prospekcie), tylko pola, które źródło podaje.
  const parametry: [string, React.ReactNode][] = [
    [osie.length > 1 ? "Osie" : "Oś", osie.map((o) => OS_NAZWA[o]).join(", ")],
    [
      rozmiary.length > 1 ? "Rozmiary" : "Rozmiar",
      <span key="r" className="tabular-nums">
        {rozmiary.map((r, i) => (
          <span key={r}>
            <span className="whitespace-nowrap">
              {pokazRozmiar(r)}
              {i < rozmiary.length - 1 ? "," : ""}
            </span>
            {i < rozmiary.length - 1 ? " " : ""}
          </span>
        ))}
      </span>,
    ],
    ...(glebokosc ? [["Głębokość bieżnika", glebokosc] as [string, string]] : []),
    ...(oznaczenia.length ? [["Oznaczenia", oznaczenia.join(", ")] as [string, string]] : []),
    ...(m.zimowa ? [["Opona zimowa", "tak (ikona w prospekcie)"] as [string, string]] : []),
    ...(m.nosnosc5t ? [["Nośność", "5000\u00a0kg na oponę (indeks 164)"] as [string, string]] : []),
    ...(m.poglebianie
      ? [
          [
            "Pogłębianie bieżnika",
            `nacięcie ${m.poglebianie.glebokosc}\u00a0mm, szerokość ${m.poglebianie.szerokosc}\u00a0mm, promień ${m.poglebianie.promien}\u00a0mm`,
          ] as [string, string],
        ]
      : []),
    ["Bieżnikowanie", BIEZNIKOWANIE],
  ];

  const fakty = [...oznaczenia, ...wyrozniki(m)].filter((f): f is string => Boolean(f));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <nav aria-label="Ścieżka" className="pt-3 text-maly text-cichy md:pt-2">
          <Link href="/" className="inline-block py-2 hover:text-tekst hover:underline">
            MÄXX
          </Link>
          <span aria-hidden="true"> / </span>
          <a href={`/#${OS_ID[osie[0]]}`} className="inline-block py-2 hover:text-tekst hover:underline first-letter:uppercase">
            {OS_NAZWA[osie[0]]}
          </a>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{m.nazwa}</span>
        </nav>

        {/* Płyta modelu jak na stronie z 2023: nazwa i oś po lewej, bieżnik wychodzi z lewego dolnego rogu
            (cięty krawędzią płyty), parametry w dwóch kolumnach po prawej. Telefon: bieżnik na dole płyty. */}
        <div className="mt-3 grid overflow-hidden rounded-plyta plyta-swiatlo md:mt-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="order-1 px-6 pt-9 md:order-none md:col-start-1 md:row-start-1 md:px-12 md:pt-12">
            <h1 className="text-model font-black tracking-[0.005em]">{m.nazwa}</h1>
            <p className="mt-4 text-wiekszy font-bold first-letter:uppercase">{osie.map((o) => OS_NAZWA[o]).join(", ")}</p>
            <p className="mt-1 max-w-[38ch] text-cichy">
              Opona na {osieNa(osie)}
              {m.zastosowanie ? sierotki(` ${m.zastosowanie}`) : ""}.
            </p>
            {fakty.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Wyróżniki">
                {fakty.map((f) => (
                  <li
                    key={f}
                    className="inline-flex min-h-9 items-center rounded-pigulka border border-linia-mocna px-3.5 text-maly font-bold"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <section
            aria-labelledby="parametry"
            className="order-3 px-6 pt-6 pb-9 md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:border-l md:border-linia md:px-12 md:py-12"
          >
            <h2 id="parametry" className="text-wiekszy font-bold">
              Parametry
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-linia pt-5 sm:gap-x-8">
              {parametry.map(([n, w]) => (
                <div key={n} className={DLUGIE.has(n) ? "max-sm:col-span-2" : undefined}>
                  <dt className="text-maly text-cichy">{n}</dt>
                  <dd className="mt-0.5 font-bold">{w}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 flex flex-wrap gap-3 border-t border-linia pt-8">
              <a
                href={IMPORTER.telefony[0].href}
                className="inline-flex min-h-12 items-center gap-2 rounded-pigulka bg-marka px-6 font-bold text-bialy tabular-nums transition-colors hover:bg-marka-hover max-sm:w-full max-sm:justify-center"
              >
                <span className="font-normal">Zapytaj:</span> {IMPORTER.telefony[0].wyswietl}
              </a>
              <a
                href="#rozmiary"
                className="inline-flex min-h-12 items-center rounded-pigulka border border-linia-mocna px-6 font-bold transition-colors hover:border-tekst max-sm:w-full max-sm:justify-center"
              >
                Tabela rozmiarów
              </a>
            </p>
          </section>

          {/* Telefon: bieżnik pod nazwą, cięty bokami płyty, góra i dół wygaszone. Desktop: lewy dolny róg płyty,
              góra wygaszona (kadr zdjęcia jest prosto ucięty), dół i bok cięte krawędzią płyty. */}
          <div className="relative order-2 mt-4 h-56 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_55%,transparent)] sm:h-72 md:order-none md:col-start-1 md:row-start-2 md:mt-0 md:h-auto md:min-h-[16rem] md:[mask-image:linear-gradient(to_bottom,transparent,#000_30%)]">
            <Obraz
              nazwa={m.obraz}
              alt={`Bieżnik opony MÄXX ${m.nazwa}`}
              sizes="(min-width: 76rem) 40rem, (min-width: 48rem) 52vw, 112vw"
              priorytet
              className="absolute top-0 left-[-6%] h-auto w-[112%] max-w-none md:top-4 md:left-[-10%] md:w-[118%]"
            />
          </div>
        </div>

        <section aria-labelledby="rozmiary" className="pt-14 md:pt-20">
          <h2 id="rozmiary" className="text-naglowek font-bold">
            Rozmiary <span className="font-black">{m.nazwa}</span>
          </h2>
          {wiersze.length > rozmiary.length && (
            <p className="mt-2 text-cichy">
              {rozmiarow(rozmiary.length)}, {pozycji(wiersze.length)}: ten sam rozmiar bywa w&nbsp;kilku wersjach
              indeksu.
            </p>
          )}
          <div className="mt-5">
            <TabelaRozmiarow wiersze={wiersze} podpis={`Rozmiary opony MÄXX ${m.nazwa}`} />
          </div>
          <p className="mt-5 max-w-[70ch] text-maly text-cichy">
            Źródło: {m.zrodlo ?? ZRODLO_DANYCH}
            {wiersze.some((r) => r.masa != null) ? `; masa: ${ZRODLO_MASY}` : ""}.
          </p>
        </section>
      </div>

      <Kontakt tytul={`Zapytaj o\u00a0${m.nazwa}`} />

      <div className="mx-auto max-w-strona px-5 md:px-8">
        <Legenda />
      </div>

      {inne.length > 0 && (
        <nav aria-labelledby="inne" className="mx-auto max-w-strona px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-24">
          <h2 id="inne" className="text-naglowek font-bold">
            Inne bieżniki na {osieNa(osie)}
          </h2>
          <ul className="-mx-5 mt-6 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
            {inne.map((x) => (
              <li key={x.slug} className="w-40 shrink-0 snap-start md:w-auto">
                <KartaBieznika m={x} maly />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
