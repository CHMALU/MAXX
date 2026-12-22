import { Obraz } from "@/components/Obraz";
import { type Jezyk, KOTWICE } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { IMPORTER, SKLEPY } from "@/lib/strona";
import { bezLamaniaMarki } from "@/lib/marka";

/** Kontakt z importerem: ciemna płyta r32 ze światłem. Ten sam układ na każdej stronie (WCAG 3.2.6). */
export function Kontakt({ j, tytul }: { j: Jezyk; tytul?: string }) {
  const t = slownik(j).kontakt;
  return (
    <section
      id={KOTWICE[j].kontakt}
      aria-labelledby="kontakt-tytul"
      className="mx-auto max-w-strona scroll-mt-4 px-5 pt-2 pb-14 md:px-8 md:pt-4 md:pb-20"
    >
      <div className="grid gap-10 rounded-plyta plyta-swiatlo px-6 py-9 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-14 md:p-14">
        <div>
          <h2 id="kontakt-tytul" className="text-naglowek font-bold">
            {tytul ?? t.tytul}
          </h2>
          <p className="mt-3 max-w-[46ch] text-cichy">{bezLamaniaMarki(t.tekst(IMPORTER.nazwaWTekscie))}</p>
          <ul className="mt-8 space-y-3">
            {IMPORTER.telefony.map((tel, i) => (
              <li key={tel.href} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={tel.href}
                  className={`inline-flex min-h-13 min-w-[14rem] items-center justify-center rounded-pigulka px-6 text-wiekszy font-bold tabular-nums transition-colors max-sm:w-full ${
                    i === 0
                      ? "bg-marka text-bialy hover:bg-marka-hover"
                      : "border border-linia-mocna hover:border-tekst"
                  }`}
                >
                  {tel.wyswietl}
                </a>
                <span className="text-cichy max-sm:w-full max-sm:text-center">{t.telefony[i]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7">
            <a
              href={`mailto:${IMPORTER.email}`}
              className="text-wiekszy font-bold text-marka-jasna underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {IMPORTER.email}
            </a>
          </p>
          <div className="mt-8 border-t border-linia pt-6">
            <h3 className="text-wiekszy font-bold">{t.gdzieKupic.tytul}</h3>
            <ul className="mt-3 space-y-2">
              {(["firmy", "indywidualni"] as const).map((k) => (
                <li key={k}>
                  <span className="text-cichy">{t.gdzieKupic[k][0]}</span>{" "}
                  <a
                    href={SKLEPY[k]}
                    className="text-marka-jasna underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    {t.gdzieKupic[k][1]}
                  </a>
                </li>
              ))}
            </ul>
            {t.gdzieKupic.jezykStron && <p className="mt-2 text-maly text-cichy">{t.gdzieKupic.jezykStron}</p>}
          </div>
        </div>
        <figure>
          {/* Zdjęcie dzienne siedziby było najjaśniejszym elementem ciemnej strony (przegląd końcowy): lekko
              przygaszone i mniej nasycone filtrem CSS, bez zmiany pliku (treść zdjęcia bez zmian). */}
          <Obraz
            nazwa="siedziba-zary"
            alt={t.altSiedziby}
            sizes="(min-width: 76rem) 30rem, (min-width: 48rem) 40vw, 90vw"
            className="aspect-[3/1] h-auto w-full rounded-zdjecie object-cover brightness-[0.86] saturate-[0.8]"
          />
          <figcaption className="mt-4 text-cichy">
            <address className="not-italic">
              <span className="font-bold text-tekst">{IMPORTER.nazwaWTekscie}</span>
              <br />
              {/* Kod pocztowy bez łamania po łączniku („68-/200”). */}
              {IMPORTER.ulica}, <span className="whitespace-nowrap">{IMPORTER.kodMiasto}</span>
              {slownik(j).kraj}
            </address>
            <a
              href={IMPORTER.mapa}
              className="mt-1 inline-block py-1 text-marka-jasna underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {t.mapa}
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
