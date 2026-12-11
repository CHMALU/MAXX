import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELE } from "@/dane/modele";
import { OS_NAZWA, model as znajdz, osieModelu, osieNa } from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { porzadekRozmiarow, pozycji, rozmiarow, zakresObreczy } from "@/lib/format";
import { sierotki } from "@/lib/typografia";
import { STRONA, ZRODLO_DANYCH } from "@/lib/strona";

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
  const unikalne = new Set(wiersze.map((r) => r.rozmiar)).size;
  const oznaczenia = [
    wiersze.every((r) => r.mPlusS) && "M+S",
    wiersze.every((r) => r.pmsf) && "3PMSF",
    wiersze.every((r) => r.poglebianie) && "do pogłębiania",
  ].filter(Boolean);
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <nav aria-label="Ścieżka" className="pt-6 text-maly text-cichy">
          <Link href="/" className="hover:underline">
            MÄXX
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href="/opony" className="hover:underline">
            Rozmiary
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{m.nazwa}</span>
        </nav>

        <div className="grid gap-8 pt-6 pb-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:pt-10">
          <div className="max-md:order-2">
            <div className="aspect-square overflow-hidden bg-tlo-2">
              <Obraz
                nazwa={m.obraz}
                alt={`Bieżnik opony MÄXX ${m.nazwa}`}
                sizes="(min-width: 76rem) 30rem, (min-width: 48rem) 40vw, 90vw"
                priorytet
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="max-md:order-1">
            <h1 className="szeroki text-tytul font-semibold tracking-[-0.02em]">{m.nazwa}</h1>
            <p className="mt-3 text-wiekszy">
              Opona na {osieNa(osie)}
              {m.zastosowanie ? sierotki(` ${m.zastosowanie}`) : ""}.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-linia py-4 sm:grid-cols-4">
              <div>
                <dt className="text-maly text-cichy">Rozmiary</dt>
                <dd className="font-semibold">{unikalne}</dd>
              </div>
              <div>
                <dt className="text-maly text-cichy">Obręcze</dt>
                <dd className="font-semibold">{zakresObreczy(wiersze)}</dd>
              </div>
              <div>
                <dt className="text-maly text-cichy">{osie.length > 1 ? "Osie" : "Oś"}</dt>
                <dd className="font-semibold">{osie.map((o) => OS_NAZWA[o].replace(/^oś /, "")).join(", ")}</dd>
              </div>
              {oznaczenia.length > 0 && (
                <div>
                  <dt className="text-maly text-cichy">Oznaczenia</dt>
                  <dd className="font-semibold">{oznaczenia.join(", ")}</dd>
                </div>
              )}
            </dl>
            {m.cechy.length > 0 && (
              <>
                <h2 className="sr-only">Cechy</h2>
                <ul className="mt-6 max-w-[62ch] space-y-3">
                  {m.cechy.map((c) => (
                    <li
                      key={c.tekst}
                      className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-2.5 before:bg-linia-mocna"
                    >
                      {c.naglowek && <strong className="font-semibold">{sierotki(c.naglowek)}. </strong>}
                      {sierotki(c.tekst)}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-6 text-maly text-cichy">Dane techniczne: {ZRODLO_DANYCH}.</p>
          </div>
        </div>

        <section aria-labelledby="rozmiary" className="pb-12">
          <h2 id="rozmiary" className="text-naglowek font-semibold">
            Rozmiary <span className="szeroki">{m.nazwa}</span>
          </h2>
          <p className="mt-1 mb-5 text-cichy">
            {rozmiarow(unikalne)}
            {wiersze.length > unikalne &&
              `, ${pozycji(wiersze.length)}: ten sam rozmiar bywa w\u00a0kilku wersjach indeksu`}
            .
          </p>
          <TabelaRozmiarow wiersze={wiersze} podpis={`Rozmiary opony MÄXX ${m.nazwa}`} />
        </section>

        <div className="border-t border-linia py-10">
          <Legenda />
        </div>
      </div>

      <Kontakt tytul={`Zapytaj o\u00a0${m.nazwa}`} />

      {inne.length > 0 && (
        <nav aria-labelledby="inne" className="mx-auto max-w-strona px-5 py-12 md:px-8">
          <h2 id="inne" className="text-naglowek font-semibold">
            Inne bieżniki na {osieNa(osie)}
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:grid-cols-6">
            {inne.map((x) => (
              <li key={x.slug}>
                <Link href={`/opony/${x.slug}`} className="group block">
                  <span className="szeroki block font-semibold text-marka group-hover:underline">{x.nazwa}</span>
                  <span className="block text-maly text-cichy">{rozmiarow(x.rozmiary)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
