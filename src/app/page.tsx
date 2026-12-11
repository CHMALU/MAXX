import type { Metadata } from "next";
import { MODELE } from "@/dane/modele";
import { czyWszystkie, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { PrzegladOsi } from "@/components/PrzegladOsi";
import { WyborRozmiaru } from "@/components/WyborRozmiaru";
import { Kontakt } from "@/components/Kontakt";
import { cale, odmiana, rozmiarow } from "@/lib/format";
import { STRONA } from "@/lib/strona";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const rozmiary = wszystkieRozmiary();
const obrecze = [...new Set(rozmiary.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
const liczbaRozmiarow = new Set(rozmiary.map((r) => r.rozmiar)).size;

// Pierwszy ekran to przegląd osi (element podpisowy), nie hero: tytuł, jedno zdanie z liczbami z danych,
// wybór rozmiaru, a zaraz pod nimi bieżniki na oś prowadzącą.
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
          className="grid gap-6 pt-7 pb-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12 md:pt-12 md:pb-12"
        >
          <div>
            <h1 id="tytul" className="szeroki text-tytul leading-[1.02] font-semibold tracking-[-0.02em]">
              Opony ciężarowe MÄXX
            </h1>
            <p className="mt-4 max-w-[46ch] text-wiekszy">
              {odmiana(MODELE.length, ["bieżnik", "bieżniki", "bieżników"])} na oś prowadzącą, napędową i&nbsp;naczepę,{" "}
              {rozmiarow(liczbaRozmiarow)} na obręcze {obrecze[0].replace(".", ",")}–{cale(obrecze.at(-1)!)}
              {zimowe ? ", wszystkie z oznaczeniami M+S i 3PMSF" : ""}.
            </p>
          </div>
          <WyborRozmiaru />
        </section>

        <div className="pb-16">
          <PrzegladOsi />
        </div>
      </div>
      <Kontakt />
    </>
  );
}
