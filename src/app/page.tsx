import type { Metadata } from "next";
import { MODELE } from "@/dane/modele";
import { OS_ID, czyWszystkie, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import type { Os } from "@/dane/typy";
import { Obraz } from "@/components/Obraz";
import { PigulkaOsi, PrzegladOsi } from "@/components/PrzegladOsi";
import { WyborRozmiaru } from "@/components/WyborRozmiaru";
import { PlytaRozmiarow } from "@/components/PlytaRozmiarow";
import { ZFabryki } from "@/components/ZFabryki";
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
const OSIE_START: Os[] = ["prowadząca", "napędowa", "naczepa"];

// Pierwszy ekran jak na starej stronie: symetria, opona w świetle na środku, a pod nią wybór rozmiaru i osie.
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
      <section aria-labelledby="tytul" className="relative overflow-x-clip">
        <div className="mx-auto max-w-strona px-5 pt-7 pb-6 text-center md:px-8 md:pt-10 md:pb-8">
          <h1 id="tytul" className="text-tytul font-bold tracking-[-0.01em]">
            Opony ciężarowe MÄXX
          </h1>
          <p className="mx-auto mt-4 max-w-[34ch] text-wiekszy text-cichy md:mt-5 md:max-w-[52ch]">
            Z&nbsp;nami każdy kilometr to bezpieczna podróż.{" "}
            {odmiana(MODELE.length, ["bieżnik", "bieżniki", "bieżników"])} na oś prowadzącą, napędową i&nbsp;naczepę,{" "}
            {rozmiarow(liczbaRozmiarow)} na obręcze{" "}
            <span className="whitespace-nowrap">
              {obrecze[0].replace(".", ",")}–{cale(obrecze.at(-1)!)}
            </span>
            {zimowe ? ", wszystkie z oznaczeniami M+S i 3PMSF" : ""}.
          </p>

          {/* Opona w świetle: poświata za nią, miękki cień i odblask na „podłodze”. */}
          <div className="relative mx-auto mt-6 w-[13.5rem] md:mt-8 md:w-[18.5rem]">
            <div
              aria-hidden="true"
              className="absolute top-[55%] left-1/2 size-[240%] -translate-1/2 poswiata-opona"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 left-1/2 h-8 w-[130%] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-link)_22%,transparent),transparent)]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-1 left-1/2 h-6 w-[92%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(0_0_0/0.9),transparent)]"
            />
            <Obraz
              nazwa="opona-maxx"
              alt="Opona ciężarowa MÄXX na naczepę, widok z boku i na bieżnik"
              sizes="(min-width: 48rem) 18.5rem, 13.5rem"
              priorytet
              className="relative h-auto w-full"
            />
          </div>

          <div className="mt-9 md:mt-11">
            <WyborRozmiaru />
          </div>
          <nav aria-label="Bieżniki na oś" className="mt-4">
            <ul className="mx-auto grid max-w-[26rem] grid-cols-3 gap-2 sm:flex sm:max-w-none sm:justify-center sm:gap-3">
              {OSIE_START.map((o) => (
                <li key={o}>
                  <PigulkaOsi os={o} href={`#${OS_ID[o]}`} pionowa />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <PrzegladOsi />
      <PlytaRozmiarow />
      <ZFabryki />
      <Kontakt />
    </>
  );
}
