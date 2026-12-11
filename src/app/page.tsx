import type { Metadata } from "next";
import Link from "next/link";
import { MODELE } from "@/dane/modele";
import { czyWszystkie, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { PrzegladOsi } from "@/components/PrzegladOsi";
import { Kontakt } from "@/components/Kontakt";
import { Obraz } from "@/components/Obraz";
import {
  cale,
  kotwicaObreczy,
  kotwicaRozmiaru,
  odmiana,
  pokazRozmiar,
  porzadekRozmiarow,
  rozmiarow,
} from "@/lib/format";
import { IMPORTER, STRONA } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const rozmiary = wszystkieRozmiary();
const obrecze = [...new Set(rozmiary.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
const liczbaRozmiarow = new Set(rozmiary.map((r) => r.rozmiar)).size;
const unikalne = (o: string) =>
  [...new Set(rozmiary.filter((r) => obrecz(r.rozmiar) === o).map((r) => r.rozmiar))].sort(porzadekRozmiarow);

export default function StronaGlowna() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: "MÄXX",
    url: STRONA.url,
    logo: `${STRONA.url}/logo.svg`,
  };
  const zimowe = czyWszystkie("mPlusS") && czyWszystkie("pmsf");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <section
          aria-labelledby="tytul"
          className="grid items-center gap-8 pt-10 pb-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:pt-14 md:pb-16"
        >
          <div>
            <h1 id="tytul" className="szeroki max-w-[14ch] text-tytul leading-[1.02] font-semibold tracking-[-0.02em]">
              Opony ciężarowe MÄXX
            </h1>
            <p className="mt-5 max-w-[50ch] text-wiekszy">
              {odmiana(MODELE.length, ["bieżnik", "bieżniki", "bieżników"])} na oś prowadzącą, napędową i&nbsp;naczepę,{" "}
              {rozmiarow(liczbaRozmiarow)} na obręcze {obrecze[0].replace(".", ",")}–{cale(obrecze.at(-1)!)}. Przy
              każdym rozmiarze: indeks nośności, głębokość bieżnika i&nbsp;etykieta UE
              {zimowe ? ", wszystkie z\u00a0oznaczeniami M+S i\u00a03PMSF" : ""}. Do Polski sprowadza je{" "}
              {sierotki(IMPORTER.nazwa)} z&nbsp;Żar.
            </p>
            <p className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/opony"
                className="inline-flex min-h-12 items-center justify-center bg-marka px-6 font-semibold text-bialy hover:bg-marka-ciemna"
              >
                Znajdź swój rozmiar
              </Link>
              <a
                href="#osie"
                className="inline-flex min-h-12 items-center justify-center border border-linia-mocna bg-bialy px-6 font-semibold hover:border-tekst"
              >
                Bieżniki według osi
              </a>
            </p>
          </div>
          <div className="hidden md:block">
            <Obraz
              nazwa="opona-maxx"
              alt="Opona ciężarowa MÄXX z napisem MÄXX na boku"
              sizes="(min-width: 76rem) 30rem, 40vw"
              priorytet
              className="h-auto w-full"
            />
          </div>
        </section>

        <section id="osie" aria-labelledby="osie-tytul" className="scroll-mt-4 pb-16">
          <h2 id="osie-tytul" className="sr-only">
            Bieżniki według osi
          </h2>
          <PrzegladOsi />
        </section>

        <section aria-labelledby="rozmiary-tytul" className="border-t border-linia py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
            <div>
              <h2 id="rozmiary-tytul" className="text-naglowek font-semibold">
                Rozmiary
              </h2>
              <p className="mt-2 text-cichy">
                Wybierz rozmiar z&nbsp;boku opony. Zobaczysz, które bieżniki go mają, z&nbsp;indeksem i&nbsp;etykietą
                UE.
              </p>
            </div>
            <div className="space-y-6">
              {obrecze.map((o) => (
                <div key={o}>
                  <h3 className="font-semibold">
                    <Link href={`/opony#${kotwicaObreczy(o)}`} className="hover:underline">
                      Obręcz {cale(o)}
                    </Link>
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {unikalne(o).map((r) => (
                      <li key={r}>
                        <Link
                          href={`/opony#${kotwicaRozmiaru(r)}`}
                          className="inline-flex min-h-11 items-center border border-linia-mocna bg-bialy px-3 font-medium tabular-nums hover:border-tekst"
                        >
                          {pokazRozmiar(r)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Kontakt />
    </>
  );
}
