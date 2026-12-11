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
  zakresGlebokosci,
} from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { pokazRozmiar, porzadekRozmiarow, pozycji, rozmiarow, zakresObreczy } from "@/lib/format";
import { sierotki } from "@/lib/typografia";
import { STRONA, ZRODLO_DANYCH, ZRODLO_MASY } from "@/lib/strona";

export const dynamicParams = false;
export const generateStaticParams = () => MODELE.map((m) => ({ model: m.slug }));

type Props = { params: Promise<{ model: string }> };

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
          <span key={r} className="whitespace-nowrap">
            {pokazRozmiar(r)}
            {i < rozmiary.length - 1 ? ", " : ""}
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <nav aria-label="Ścieżka" className="pt-5 text-maly text-cichy">
          <Link href="/" className="inline-block py-2 hover:underline">
            MÄXX
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href={`/#${OS_ID[osie[0]]}`} className="inline-block py-2 hover:underline first-letter:uppercase">
            {OS_NAZWA[osie[0]]}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{m.nazwa}</span>
        </nav>

        {/* Telefon: tytuł, zdjęcie, tabela rozmiarów, parametry. Desktop: tytuł i parametry obok zdjęcia, tabela pod. */}
        <div className="grid gap-x-16 gap-y-6 pt-3 pb-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:pt-6">
          <div className="md:col-start-1 md:row-start-1">
            <h1 className="szeroki text-tytul font-semibold tracking-[-0.02em]">{m.nazwa}</h1>
            <p className="mt-3 max-w-[48ch] text-wiekszy">
              Opona na {osieNa(osie)}
              {m.zastosowanie ? sierotki(` ${m.zastosowanie}`) : ""}.
            </p>
          </div>

          <div className="md:col-start-2 md:row-span-2 md:row-start-1">
            <div className="aspect-[16/9] overflow-hidden bg-tlo-2 md:aspect-square">
              <Obraz
                nazwa={m.obraz}
                alt={`Bieżnik opony MÄXX ${m.nazwa}`}
                sizes="(min-width: 76rem) 28rem, (min-width: 48rem) 38vw, 90vw"
                priorytet
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <section aria-labelledby="parametry" className="max-md:order-last md:col-start-1 md:row-start-2">
            <h2 id="parametry" className="text-wiekszy font-semibold md:sr-only">
              Parametry
            </h2>
            <dl className="mt-2 border-t border-tekst md:mt-0">
              {parametry.map(([n, w]) => (
                <div
                  key={n}
                  className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-4 border-b border-linia py-2.5"
                >
                  <dt className="text-cichy">{n}</dt>
                  <dd className="font-semibold">{w}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-maly text-cichy">
              Źródło: {m.zrodlo ?? ZRODLO_DANYCH}
              {wiersze.some((r) => r.masa != null) ? `; masa: ${ZRODLO_MASY}` : ""}.
            </p>
          </section>

          <section aria-labelledby="rozmiary" className="md:col-span-2 md:row-start-3 md:pt-6">
            <h2 id="rozmiary" className="text-naglowek font-semibold">
              Rozmiary <span className="szeroki">{m.nazwa}</span>
            </h2>
            {wiersze.length > rozmiary.length && (
              <p className="mt-1 text-cichy">
                {rozmiarow(rozmiary.length)}, {pozycji(wiersze.length)}: ten sam rozmiar bywa w&nbsp;kilku wersjach
                indeksu.
              </p>
            )}
            <div className="mt-4">
              <TabelaRozmiarow wiersze={wiersze} podpis={`Rozmiary opony MÄXX ${m.nazwa}`} />
            </div>
          </section>
        </div>
      </div>

      <Kontakt tytul={`Zapytaj o\u00a0${m.nazwa}`} />

      <div className="mx-auto max-w-strona px-5 py-10 md:px-8">
        <Legenda />
      </div>

      {inne.length > 0 && (
        <nav aria-labelledby="inne" className="border-t border-linia">
          <div className="mx-auto max-w-strona px-5 py-10 md:px-8">
            <h2 id="inne" className="text-naglowek font-semibold">
              Inne bieżniki na {osieNa(osie)}
            </h2>
            <ul className="mt-5 grid grid-cols-3 gap-x-6 gap-y-3 sm:grid-cols-4 lg:grid-cols-7">
              {inne.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={`/opony/${x.slug}`}
                    className="szeroki inline-block py-1 font-semibold text-marka hover:underline"
                  >
                    {x.nazwa}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </>
  );
}
