import { MODELE } from "@/dane/modele";
import { osieModelu } from "@/dane/pomocnicze";
import type { Os } from "@/dane/typy";
import { type Jezyk, KOTWICE, OS_DATA } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { KartaBieznika } from "@/components/KartaBieznika";
import { PiktogramOsi } from "@/components/PiktogramOsi";
import { StanFiltraOsi } from "@/components/StanFiltraOsi";

const OSIE_FILTRA: Os[] = ["prowadząca", "napędowa", "naczepa"];

/** Etykieta osi ze schematem pojazdu (filtr w sekcji bieżników): schemat nad nazwą, liczba bieżników obok niej. */
function EtykietaOsi({ os, napis, href, filtr, liczba }: { os: Os; napis: string; href: string; filtr?: string; liczba?: number }) {
  return (
    <a
      href={href}
      data-filtr={filtr}
      className="flex h-full flex-col items-center gap-3 rounded-zdjecie border border-linia bg-plyta-2 px-2 pt-4 pb-3.5 text-center leading-tight font-bold transition-colors hover:border-tekst max-sm:text-maly sm:px-5 sm:pt-5 sm:pb-4"
    >
      <PiktogramOsi osie={[os]} className="h-auto w-24 sm:w-32 lg:w-36" />
      <span>
        {napis}
        {liczba != null && <span className="ml-1.5 font-normal tabular-nums">{liczba}</span>}
      </span>
    </a>
  );
}

/**
 * Bieżniki według osi: filtr etykietami ze schematem pojazdu (PiktogramOsi) i karty z bieżnikiem
 * ciętym krawędzią. Stan filtra jest w adresie (/#napedowa, /en#drive-axle): kotwice poniżej + :has(:target)
 * w globals.css (po atrybutach data-*, te same w każdym języku), więc działa bez JS, z klawiatury (zwykłe linki)
 * i po odświeżeniu. StanFiltraOsi dodaje aria-current i komunikat dla czytnika ekranu.
 */
export function PrzegladOsi({ j }: { j: Jezyk }) {
  const t = slownik(j);
  const k = KOTWICE[j];
  const liczba = (os: Os) => MODELE.filter((m) => osieModelu(m).includes(os)).length;
  // Komunikaty po zmianie filtra (liczby z danych, jak karty poniżej) i kotwice z adresu → klucz filtra.
  const komunikaty: Record<string, string> = { biezniki: t.przegladOsi.komunikat(MODELE.length) };
  const kotwice: Record<string, string> = {};
  for (const o of OSIE_FILTRA) {
    komunikaty[OS_DATA[o]] = t.przegladOsi.komunikat(liczba(o), o);
    kotwice[k.osie[o]] = OS_DATA[o];
  }
  return (
    <section id={k.biezniki} data-przeglad-osi="" aria-labelledby="biezniki-t" className="relative poswiata-lewa">
      {OSIE_FILTRA.map((o) => (
        <span key={o} id={k.osie[o]} data-kotwica-osi={OS_DATA[o]} className="block h-0" />
      ))}
      <div className="mx-auto max-w-strona px-5 pt-12 pb-16 md:px-8 md:pt-16 md:pb-24">
        <div className="text-center">
          <h2 id="biezniki-t" className="text-naglowek font-bold">
            {t.przegladOsi.tytul}
          </h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-cichy">{t.przegladOsi.tekst(MODELE.length)}</p>
          <nav aria-label={t.przegladOsi.filtr} className="mt-7">
            <ul className="mx-auto grid max-w-[52rem] grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              <li>
                <EtykietaOsi
                  os="wszystkie"
                  napis={t.przegladOsi.wszystkie}
                  href={`#${k.biezniki}`}
                  filtr="biezniki"
                  liczba={MODELE.length}
                />
              </li>
              {OSIE_FILTRA.map((o) => (
                <li key={o}>
                  <EtykietaOsi
                    os={o}
                    napis={t.os.krotko[o]}
                    href={`#${k.osie[o]}`}
                    filtr={OS_DATA[o]}
                    liczba={liczba(o)}
                  />
                </li>
              ))}
            </ul>
          </nav>
          <StanFiltraOsi kotwice={kotwice} komunikaty={komunikaty} />
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {MODELE.map((m) => (
            <li key={m.slug} data-osie={osieModelu(m).map((o) => OS_DATA[o]).join(" ")}>
              <KartaBieznika m={m} j={j} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
