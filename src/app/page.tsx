import type { Metadata } from "next";
import { MODELE } from "@/dane/modele";
import { czyWszystkie, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { Obraz } from "@/components/Obraz";
import { PrzegladOsi } from "@/components/PrzegladOsi";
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

// Pierwszy ekran jak na starej stronie: symetria, opona w świetle na środku, a pod nią wybór rozmiaru. Osie wybiera
// się w filtrze nad kartami tuż poniżej (i w nawigacji), więc pierwszy ekran ich nie powtarza.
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
      <section aria-labelledby="tytul" className="relative isolate overflow-x-clip">
        {/* Baner: hala fabryki producenta nocą (kadr z filmu, scripts/kadr-hero.mjs), aleja z rzędem pras biegnie
            do środka, a opona stoi na niej w świetle. Kadr wygasa do nocy na brzegach; od md wchodzi pod nagłówek. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-0 -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_130%_74%_at_50%_42%,#000_40%,transparent_100%)] md:-top-24 md:[mask-image:radial-gradient(ellipse_78%_72%_at_50%_42%,#000_45%,transparent_100%)]"
        >
          <Obraz
            nazwa="hero-hala"
            alt=""
            sizes="100vw"
            priorytet
            className="absolute inset-0 size-full object-cover object-[64%_46%] md:left-[-24%] md:w-[124%] md:max-w-none"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-noc)_0%,color-mix(in_srgb,var(--color-noc)_55%,transparent)_30%,transparent_55%,color-mix(in_srgb,var(--color-noc)_70%,transparent)_100%)]" />
        </div>
        <div className="mx-auto max-w-strona px-5 pt-8 pb-8 text-center md:px-8 md:pt-12 md:pb-12">
          <h1 id="tytul" className="text-tytul font-normal tracking-[-0.005em]">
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
          <div className="relative mx-auto mt-5 w-[10.5rem] sm:w-[13.5rem] md:mt-8 md:w-[18.5rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[55%] left-1/2 size-[240%] -translate-1/2 poswiata-opona"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 left-1/2 h-8 w-[130%] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-marka-jasna)_22%,transparent),transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-1/2 h-6 w-[92%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(0_0_0/0.9),transparent)]"
            />
            <Obraz
              nazwa="opona-maxx"
              alt="Opona ciężarowa MÄXX z napisem marki na boku"
              sizes="(min-width: 48rem) 18.5rem, (min-width: 40rem) 13.5rem, 10.5rem"
              priorytet
              className="relative h-auto w-full"
            />
          </div>

          <div className="mt-7 md:mt-11">
            <WyborRozmiaru />
          </div>
        </div>
      </section>

      <PrzegladOsi />
      <PlytaRozmiarow />
      <ZFabryki />
      <Kontakt />
    </>
  );
}
