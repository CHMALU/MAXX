import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELE } from "@/dane/modele";
import { ARTYKULY, PORADNIK_TEKSTY } from "@/dane/poradnik";
import { zastosowanie, zrodloModelu } from "@/dane/modele-tlumaczenia";
import { model as znajdz, osieModelu, unikalneRozmiary, wyrozniki, zakresGlebokosci } from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { KartaBieznika } from "@/components/KartaBieznika";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { artykulu, GLOWNA, type Jezyk, KOTWICE, modelu, sciezka } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { ileRozmiarow, pokazRozmiar, porzadekRozmiarow, zakresObreczy } from "@/lib/format";
import { sierotki } from "@/lib/typografia";
import { jsonLd, ldModelu, metadane } from "@/lib/seo";
import { IMPORTER } from "@/lib/strona";
import { bezLamaniaMarki } from "@/lib/marka";

/** Parametry z długą wartością: na telefonie na całą szerokość płyty, reszta w dwóch kolumnach. */
type Parametr = { n: string; w: React.ReactNode; dlugi?: boolean };

/** Opis strony modelu (meta description i Product.description). */
function opisModelu(j: Jezyk, slug: string) {
  const m = znajdz(slug)!;
  return slownik(j).model.opis(
    m.nazwa,
    osieModelu(m),
    zastosowanie(m, j),
    ileRozmiarow(m.rozmiary),
    zakresObreczy(m.rozmiary, j),
  );
}

export function metaModelu(j: Jezyk, slug: string): Metadata {
  const m = znajdz(slug);
  if (!m) return {};
  const t = slownik(j).model;
  return metadane(j, modelu(slug), {
    tytul: t.tytul(m.nazwa, osieModelu(m)),
    opis: opisModelu(j, slug),
    ogTytul: `MÄXX ${m.nazwa}`,
    obraz: m.slug,
  });
}

export function StronaModelu({ j, slug }: { j: Jezyk; slug: string }) {
  const m = znajdz(slug);
  if (!m) notFound();
  const t = slownik(j);
  const tm = t.model;
  const osie = osieModelu(m);
  const wiersze = [...m.rozmiary].sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar));
  const rozmiary = unikalneRozmiary(wiersze);
  const glebokosc = zakresGlebokosci(m, j);
  const oznaczenia = [wiersze.every((r) => r.mPlusS) && "M+S", wiersze.every((r) => r.pmsf) && "3PMSF"].filter(Boolean);
  const inne = MODELE.filter((x) => x.slug !== m.slug && osieModelu(x).some((o) => osie.includes(o)));
  const zast = zastosowanie(m, j);
  const glowna = sciezka(j, GLOWNA);

  // Karta danych: parametry jako tabela nazwa–wartość (jak w prospekcie), tylko pola, które źródło podaje.
  const parametry: Parametr[] = [
    { n: osie.length > 1 ? tm.p.osie : tm.p.os, w: osie.map((o) => t.os.nazwa[o]).join(", "), dlugi: osie.length > 1 },
    {
      n: rozmiary.length > 1 ? tm.p.rozmiary : tm.p.rozmiar,
      dlugi: true,
      w: (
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
        </span>
      ),
    },
    ...(glebokosc ? [{ n: tm.p.glebokosc, w: glebokosc }] : []),
    ...(oznaczenia.length ? [{ n: tm.p.oznaczenia, w: oznaczenia.join(", ") }] : []),
    ...(m.zimowa ? [{ n: tm.p.zimowa, w: tm.p.zimowaTak }] : []),
    ...(m.nosnosc5t ? [{ n: tm.p.nosnosc, w: tm.p.nosnoscWartosc, dlugi: true }] : []),
    ...(m.poglebianie
      ? [
          {
            n: tm.p.poglebianie,
            w: tm.p.poglebianieWartosc(m.poglebianie.glebokosc, m.poglebianie.szerokosc, m.poglebianie.promien),
            dlugi: true,
          },
        ]
      : []),
    { n: tm.p.bieznikowanie, w: bezLamaniaMarki(tm.p.bieznikowanieWartosc), dlugi: true },
  ];

  const fakty = [...oznaczenia, ...wyrozniki(m, j)].filter((f): f is string => Boolean(f));
  const zrodlo = zrodloModelu(m, j) ?? t.zrodla.danych;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(ldModelu(j, m, osie[0], opisModelu(j, slug)))}
      />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <nav aria-label={tm.sciezka} className="pt-3 text-maly text-cichy md:pt-2">
          <Link href={glowna} className="inline-block py-2 hover:text-tekst hover:underline">
            MÄXX
          </Link>
          <span aria-hidden="true"> / </span>
          <a
            href={`${glowna}#${KOTWICE[j].osie[osie[0]]}`}
            className="inline-block py-2 hover:text-tekst hover:underline first-letter:uppercase"
          >
            {t.os.nazwa[osie[0]]}
          </a>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{m.nazwa}</span>
        </nav>

        {/* Płyta modelu jak na stronie z 2023: nazwa i oś po lewej, bieżnik wychodzi z lewego dolnego rogu
            (cięty krawędzią płyty), parametry w dwóch kolumnach po prawej. Telefon: bieżnik pod nazwą.
            Nazwa lekka jak h1 głównej (Lato 400, do 64 px): miejsce w lewej kolumnie dostaje bieżnik. */}
        <div className="mt-3 grid overflow-hidden rounded-plyta plyta-swiatlo md:mt-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="order-1 px-6 pt-9 md:order-none md:col-start-1 md:row-start-1 md:px-12 md:pt-12">
            <h1 className="text-model font-normal tracking-[-0.005em]">{m.nazwa}</h1>
            <p className="mt-4 text-wiekszy font-bold first-letter:uppercase">
              {osie.map((o) => t.os.nazwa[o]).join(", ")}
            </p>
            <p className="mt-1 max-w-[38ch] text-cichy">
              {tm.zdanie(osie, zast && j === "pl" ? sierotki(zast) : zast)}
            </p>
            {fakty.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={tm.wyrozniki}>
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
              {tm.parametry}
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-linia pt-5 sm:gap-x-8">
              {parametry.map(({ n, w, dlugi }) => (
                <div key={n} className={dlugi ? "max-sm:col-span-2" : undefined}>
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
                <span className="font-normal">{tm.zapytaj}</span> {IMPORTER.telefony[0].wyswietl}
              </a>
              <a
                href={`#${KOTWICE[j].rozmiary}`}
                className="inline-flex min-h-12 items-center rounded-pigulka border border-linia-mocna px-6 font-bold transition-colors hover:border-tekst max-sm:w-full max-sm:justify-center"
              >
                {tm.tabelaRozmiarow}
              </a>
            </p>
          </section>

          {/* Telefon: bieżnik pod nazwą, cięty bokami płyty, góra i dół wygaszone. Od sm: lewy dolny róg płyty,
              góra wygaszona (kadr zdjęcia jest prosto ucięty), lewy bok i dół cięte krawędzią płyty, prawy bok
              wygasa przed linią kolumn (bez twardego cięcia). Źródło ma ok. 920 px (wyższej rozdzielczości nie ma),
              więc od sm zdjęcie ma najwyżej 30rem: na ekranie 2× to ok. 960 px, tyle co źródło. */}
          <div className="relative order-2 mt-4 h-56 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_38%,#000_62%,transparent)] sm:h-72 md:order-none md:col-start-1 md:row-start-2 md:mt-0 md:h-auto md:min-h-[18rem] md:[mask-image:linear-gradient(to_bottom,transparent,#000_30%)]">
            <Obraz
              nazwa={m.obraz}
              alt={tm.altBieznika(m.nazwa)}
              sizes="(min-width: 64rem) 30rem, (min-width: 48rem) 40vw, (min-width: 40rem) 30rem, 112vw"
              priorytet
              className="absolute top-0 left-0 h-auto w-full max-w-none sm:w-[min(100%,30rem)] sm:[mask-image:linear-gradient(to_left,transparent,#000_24%)] md:top-2"
            />
          </div>
        </div>

        <section aria-labelledby={KOTWICE[j].rozmiary} className="pt-14 md:pt-20">
          <h2 id={KOTWICE[j].rozmiary} className="text-naglowek font-bold">
            {tm.rozmiaryModelu[0]}
            <span className="font-black">{m.nazwa}</span>
            {tm.rozmiaryModelu[1]}
          </h2>
          {wiersze.length > rozmiary.length && (
            <p className="mt-2 text-cichy">{tm.wersjeIndeksu(rozmiary.length, wiersze.length)}</p>
          )}
          <div className="mt-5">
            <TabelaRozmiarow j={j} wiersze={wiersze} podpis={tm.podpisTabeli(m.nazwa)} />
          </div>
          <p className="mt-5 max-w-[70ch] text-maly text-cichy">
            {tm.zrodlo}
            {bezLamaniaMarki(zrodlo)}
            {wiersze.some((r) => r.masa != null) ? `${tm.masa}${t.zrodla.masy}` : ""}.
          </p>
        </section>
      </div>

      <Kontakt j={j} tytul={t.kontakt.zapytajO(m.nazwa)} />

      <div className="mx-auto max-w-strona px-5 md:px-8">
        <Legenda j={j} />
      </div>

      {/* Poradnik jest tylko po polsku: artykuły, które opisują ten model. */}
      {j === "pl" && ARTYKULY.some((a) => a.modele.includes(m.slug)) && (
        <nav aria-labelledby="z-poradnika" className="mx-auto max-w-strona px-5 pt-14 md:px-8 md:pt-20">
          <h2 id="z-poradnika" className="text-naglowek font-bold">
            {PORADNIK_TEKSTY.naStronieModelu}
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-5">
            {ARTYKULY.filter((a) => a.modele.includes(m.slug)).map((a) => (
              <li key={a.slug}>
                <Link
                  href={sciezka("pl", artykulu(a.slug))}
                  className="group block h-full rounded-karta bg-plyta-2 p-5 transition-colors hover:bg-[#222631] md:p-6"
                >
                  <span className="block text-wiekszy font-bold group-hover:underline">{a.tytul}</span>
                  <span className="mt-2 block text-cichy">{a.lead}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {inne.length > 0 && (
        <nav aria-labelledby="inne" className="mx-auto max-w-strona px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-24">
          <h2 id="inne" className="text-naglowek font-bold">
            {tm.inne(osie)}
          </h2>
          <ul className="-mx-5 mt-6 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
            {inne.map((x) => (
              <li key={x.slug} className="w-40 shrink-0 snap-start md:w-auto">
                <KartaBieznika m={x} j={j} maly />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

/** Do generateStaticParams. */
export const SLUGI = MODELE.map((m) => m.slug);
