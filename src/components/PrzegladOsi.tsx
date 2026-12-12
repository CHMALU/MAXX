import { MODELE } from "@/dane/modele";
import { OS_ID, OS_KROTKO, osieModelu } from "@/dane/pomocnicze";
import type { Os } from "@/dane/typy";
import { KartaBieznika } from "@/components/KartaBieznika";
import { PiktogramOsi } from "@/components/PiktogramOsi";
import { StanFiltraOsi } from "@/components/StanFiltraOsi";
import { odmiana } from "@/lib/format";

const OSIE_FILTRA: Os[] = ["prowadząca", "napędowa", "naczepa"];

/** Pigułka osi z piktogramem (filtr w sekcji bieżników i skróty w pierwszym ekranie). */
export function PigulkaOsi({
  os,
  href,
  filtr,
  liczba,
  pionowa = false,
}: {
  os: Os;
  href: string;
  filtr?: string;
  liczba?: number;
  pionowa?: boolean;
}) {
  return (
    <a
      href={href}
      data-filtr={filtr}
      className={`flex min-h-12 items-center justify-center gap-x-2.5 border border-linia-mocna bg-plyta-2/70 font-bold whitespace-nowrap transition-colors hover:border-tekst ${
        pionowa
          ? "flex-col gap-y-1 rounded-karta px-2 py-3 text-maly sm:flex-row sm:rounded-pigulka sm:px-5 sm:py-0 sm:text-tresc"
          : "rounded-pigulka px-4 sm:px-5"
      }`}
    >
      <PiktogramOsi os={os} className="h-6 w-auto shrink-0" />
      <span>
        {os === "wszystkie" ? "Wszystkie" : OS_KROTKO[os]}
        {liczba != null && <span className="ml-1.5 font-normal tabular-nums">{liczba}</span>}
      </span>
    </a>
  );
}

/**
 * Bieżniki według osi: filtr pigułkami z piktogramami (jak ikony osi na starej stronie) i karty z bieżnikiem
 * ciętym krawędzią. Stan filtra jest w adresie (/#napedowa): kotwice poniżej + :has(:target) w globals.css,
 * więc działa bez JS, z klawiatury (zwykłe linki) i po odświeżeniu. StanFiltraOsi dodaje aria-current
 * i komunikat dla czytnika ekranu.
 */
export function PrzegladOsi() {
  const liczba = (os: Os) => MODELE.filter((m) => osieModelu(m).includes(os)).length;
  return (
    <section id="biezniki" aria-labelledby="biezniki-t" className="relative poswiata-lewa">
      {OSIE_FILTRA.map((o) => (
        <span key={o} id={OS_ID[o]} data-kotwica-osi="" className="block h-0" />
      ))}
      <div className="mx-auto max-w-strona px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-24">
        <div className="text-center">
          <h2 id="biezniki-t" className="text-naglowek font-bold">
            Bieżniki według osi
          </h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-cichy">
            {odmiana(MODELE.length, ["bieżnik", "bieżniki", "bieżników"])}. Wybierz oś, a&nbsp;potem model, żeby
            zobaczyć rozmiary, indeksy i&nbsp;etykietę UE.
          </p>
          <nav aria-label="Filtr osi" className="mt-7">
            <ul className="mx-auto grid max-w-md grid-cols-2 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-3">
              <li>
                <PigulkaOsi os="wszystkie" href="#biezniki" filtr="biezniki" liczba={MODELE.length} />
              </li>
              {OSIE_FILTRA.map((o) => (
                <li key={o}>
                  <PigulkaOsi os={o} href={`#${OS_ID[o]}`} filtr={OS_ID[o]} liczba={liczba(o)} />
                </li>
              ))}
            </ul>
          </nav>
          <StanFiltraOsi />
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {MODELE.map((m) => (
            <li key={m.slug} data-osie={osieModelu(m).map((o) => OS_ID[o]).join(" ")}>
              <KartaBieznika m={m} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
