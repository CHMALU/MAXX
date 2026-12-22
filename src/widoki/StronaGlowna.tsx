import type { Metadata } from "next";
import { MODELE } from "@/dane/modele";
import { czyWszystkie, obrecz, wszystkieRozmiary } from "@/dane/pomocnicze";
import { FilmHero } from "@/components/FilmHero";
import { Obraz } from "@/components/Obraz";
import { OponaHero } from "@/components/OponaHero";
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

// Pierwszy ekran v3 (uwaga Dawida: opona i napis „nie siedzą” na filmie, ma przyciągać): opona w świetle ze strony z 2023
// jest ogromna i wychodzi poza prawą krawędź, dół ginie w ciemności, a tekst i rozmiar mają własną, spokojną stronę
// po lewej. Film hali zostaje tłem. Telefon: tekst i rozmiar u góry, opona pod nimi.
export function StronaGlowna({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const zimowe = czyWszystkie("mPlusS") && czyWszystkie("pmsf");
  const [przed, po] = t.glowna.lead(MODELE.length, liczbaRozmiarow);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ldGlowna(j))} />
      <section
        aria-labelledby="tytul"
        className="relative isolate overflow-clip pb-[21rem] sm:pb-[27rem] md:-mt-[5.25rem] md:pt-[5.25rem] md:pb-0"
      >
        {/* Hala fabryki producenta nocą: zdjęcie (element LCP), a po załadowaniu pętla filmu w tym samym tonie
            (FilmHero). Od md wchodzi pod nagłówek; przyciemnienie po stronie tekstu, dół wygasa do tła strony. */}
        <FilmHero
          className="pointer-events-none absolute inset-x-0 top-0 bottom-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
          napisy={t.glowna.film}
          nakladka={
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-noc)_0%,color-mix(in_srgb,var(--color-noc)_72%,transparent)_34%,transparent_62%)] md:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-noc)_88%,transparent)_0%,color-mix(in_srgb,var(--color-noc)_70%,transparent)_38%,transparent_66%),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-noc)_70%,transparent),transparent_24%)]" />
          }
        >
          <Obraz
            nazwa="hero-hala"
            alt=""
            sizes="100vw"
            priorytet
            className="absolute inset-0 size-full object-cover object-[56%_70%] brightness-130 md:object-[64%_46%]"
          />
        </FilmHero>

        {/* Opona: szerokość od okna, żeby na każdym ekranie wychodziła poza prawą krawędź; dół ginie w tle strony
            (gradient sekcji pod spodem), więc przejście do następnej sekcji nie ma krawędzi. */}
        <div className="absolute top-[calc(100%-19.5rem)] left-[30%] -z-10 w-[21rem] sm:top-[calc(100%-29rem)] sm:left-[42%] sm:w-[25rem] md:top-[5.25rem] md:left-[56%] md:w-[clamp(26rem,54vw,54rem)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[42%] left-1/2 size-[190%] -translate-1/2 poswiata-opona"
          />
          <OponaHero maska="/obrazy/opona-maxx-640.webp" jasna="/obrazy/opona-maxx-896.webp">
            <Obraz
              nazwa="opona-maxx"
              alt={t.glowna.altOpony}
              sizes="(min-width: 48rem) min(54vw, 54rem), (min-width: 40rem) 25rem, 20rem"
              priorytet
              className="h-auto w-full"
            />
          </OponaHero>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-noc to-transparent md:h-72"
        />

        <div className="mx-auto flex max-w-strona flex-col justify-center px-5 pt-8 md:min-h-[clamp(34rem,calc(100svh-5.25rem),50rem)] md:px-8 md:pt-0 md:pb-24">
          <h1 id="tytul" className="text-tytul font-normal tracking-[-0.015em]">
            {t.glowna.h1.map((w, i) => (
              <span key={w} className="block">
                {i > 0 && " "}
                {bezLamaniaMarki(w)}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[40ch] text-wiekszy text-pretty text-jasny md:mt-6 md:max-w-[min(44ch,46vw)] lg:text-lead">
            {przed}
            <span className="whitespace-nowrap">
              {zakresCali(obrecze[0], obrecze.at(-1)!, j)}
              {po}
            </span>
            {zimowe ? t.glowna.zimowe : ""}.
          </p>
          <div className="mt-8 md:mt-12 md:max-w-[min(36rem,48vw)]">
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
