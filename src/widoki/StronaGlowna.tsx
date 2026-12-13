import type { Metadata } from "next";
import { MODELE } from "@/dane/modele";
import { czyWszystkie, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { FilmHero } from "@/components/FilmHero";
import { Obraz } from "@/components/Obraz";
import { PrzegladOsi } from "@/components/PrzegladOsi";
import { WyborRozmiaru } from "@/components/WyborRozmiaru";
import { PlytaRozmiarow } from "@/components/PlytaRozmiarow";
import { ZFabryki } from "@/components/ZFabryki";
import { Kontakt } from "@/components/Kontakt";
import { GLOWNA, type Jezyk } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { zakresCali } from "@/lib/format";
import { jsonLd, ldGlowna, metadane } from "@/lib/seo";
import { bezLamaniaMarki } from "@/lib/marka";

const rozmiary = wszystkieRozmiary();
const obrecze = [...new Set(rozmiary.map((r) => obrecz(r.rozmiar)))].sort((a, b) => parseFloat(a) - parseFloat(b));
const liczbaRozmiarow = new Set(rozmiary.map((r) => r.rozmiar)).size;

export function metaGlowna(j: Jezyk): Metadata {
  const t = slownik(j);
  return metadane(j, GLOWNA, { tytul: { absolute: t.meta.tytul }, opis: t.meta.opis, ogTytul: t.meta.tytul });
}

// Pierwszy ekran jak na starej stronie: symetria, opona w świetle na środku, a pod nią wybór rozmiaru. Osie wybiera
// się w filtrze nad kartami tuż poniżej (i w nawigacji), więc pierwszy ekran ich nie powtarza.
export function StronaGlowna({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const zimowe = czyWszystkie("mPlusS") && czyWszystkie("pmsf");
  const [przed, po] = t.glowna.lead(MODELE.length, liczbaRozmiarow);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ldGlowna(j))} />
      <section aria-labelledby="tytul" className="relative isolate overflow-x-clip">
        {/* Baner: hala fabryki producenta nocą (kadr z filmu, scripts/kadr-hero.mjs), aleja z rzędem pras biegnie
            do środka, a opona stoi na niej w świetle. Na zdjęciu (poster i element LCP) po załadowaniu strony
            rusza pętla z tego samego filmu w tym samym tonie (FilmHero, scripts/film-hero.mjs): prasy, formy, hale;
            przy reduced motion i Save-Data zostaje zdjęcie. Kadr wygasa do nocy na brzegach; od md wchodzi pod
            nagłówek. Telefon: kadr niżej (podłoga alei i światła za oponą), jaśniejszy, a przyciemnienie tylko pod
            tekstem (kontrast leadu ≥ 5:1, zmierzony na zrzucie bez tekstu), więc hala jest czytelna wokół opony; dół
            wygasa maską do tła strony (bez krawędzi nad sekcją bieżników). */}
        <FilmHero
          className="pointer-events-none absolute inset-x-0 top-0 bottom-0 -z-10 overflow-hidden [mask-composite:intersect] [mask-image:radial-gradient(ellipse_150%_90%_at_50%_50%,#000_50%,transparent_100%),linear-gradient(to_bottom,#000_72%,transparent)] md:-top-24 md:[mask-image:radial-gradient(ellipse_78%_72%_at_50%_42%,#000_45%,transparent_100%)]"
          napisy={t.glowna.film}
          nakladka={
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-noc)_0%,color-mix(in_srgb,var(--color-noc)_75%,transparent)_30%,color-mix(in_srgb,var(--color-noc)_50%,transparent)_40%,transparent_52%)] md:bg-[linear-gradient(to_bottom,var(--color-noc)_0%,color-mix(in_srgb,var(--color-noc)_55%,transparent)_30%,transparent_55%,color-mix(in_srgb,var(--color-noc)_70%,transparent)_100%)]" />
          }
        >
          <Obraz
            nazwa="hero-hala"
            alt=""
            sizes="100vw"
            priorytet
            className="absolute inset-0 size-full object-cover object-[56%_70%] brightness-130 md:left-[-24%] md:w-[124%] md:max-w-none md:object-[64%_46%] md:brightness-100"
          />
        </FilmHero>
        <div className="mx-auto max-w-strona px-5 pt-8 pb-8 text-center md:px-8 md:pt-12 md:pb-12">
          <h1 id="tytul" className="text-tytul font-normal tracking-[-0.005em]">
            {bezLamaniaMarki(t.glowna.h1)}
          </h1>
          <p className="mx-auto mt-4 max-w-[34ch] text-wiekszy text-cichy md:mt-5 md:max-w-[52ch]">
            {przed}
            <span className="whitespace-nowrap">
              {zakresCali(obrecze[0], obrecze.at(-1)!, j)}
              {po}
            </span>
            {zimowe ? t.glowna.zimowe : ""}.
          </p>

          {/* Opona w świetle: poświata za nią i cień na „podłodze”. Cień rzucony w lewo to rozmyty cień z oryginalnego
              zdjęcia opony ze strony z 2023 (scripts/cien-opony.mjs: dziura pod oponą zalana, bez jasnej szczeliny przy
              konturze; położenie względem opony z wyniku skryptu). Jasnego odblasku pod oponą już nie ma: robił jasny pas
              pod krawędzią cienia, przez który opona wyglądała na doklejoną. */}
          <div className="relative mx-auto mt-5 w-[10.5rem] sm:w-[13.5rem] md:mt-8 md:w-[18.5rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[55%] left-1/2 size-[240%] -translate-1/2 poswiata-opona"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-1/2 h-6 w-[92%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(0_0_0/0.9),transparent)]"
            />
            <Obraz
              nazwa="opona-cien"
              alt=""
              sizes="(min-width: 48rem) 23rem, (min-width: 40rem) 17rem, 13rem"
              className="pointer-events-none absolute top-[65.6%] left-[-65%] h-auto w-[123.5%] max-w-none"
            />
            <Obraz
              nazwa="opona-maxx"
              alt={t.glowna.altOpony}
              sizes="(min-width: 48rem) 18.5rem, (min-width: 40rem) 13.5rem, 10.5rem"
              priorytet
              className="relative h-auto w-full"
            />
          </div>

          <div className="mt-7 md:mt-11">
            <WyborRozmiaru j={j} />
          </div>
        </div>
      </section>

      <PrzegladOsi j={j} />
      <PlytaRozmiarow j={j} />
      <ZFabryki j={j} />
      <Kontakt j={j} />
    </>
  );
}
