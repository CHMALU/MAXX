"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import type { Os } from "@/dane/typy";
import type { WierszZModelem } from "@/dane/pomocnicze";
import { type Jezyk, KOTWICE, OS_W_ADRESIE, PARAMETRY, rozmiarSlug as slug } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { bezLamaniaMarki } from "@/lib/marka";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { PiktogramOsi } from "@/components/PiktogramOsi";
import { cale, kotwicaObreczy, pokazRozmiar, porzadekRozmiarow } from "@/lib/format";

type Grupa = { obrecz: string; wiersze: WierszZModelem[] };
type FiltrOsi = Os | "dowolna";

const PRZYCISK =
  "inline-flex min-h-11 items-center rounded-pigulka border border-linia-mocna px-4 font-bold transition-colors hover:border-tekst aria-pressed:border-marka aria-pressed:bg-marka aria-pressed:text-bialy";

/**
 * Tabele rozmiarów pogrupowane obręczą, z filtrami: oś, obręcz, rozmiar. HTML z builda pokazuje wszystko
 * (działa bez JS); filtry tylko ukrywają wiersze. Stan filtrów w adresie (?os=…&obrecz=…&rozmiar=…), więc link
 * z wyboru rozmiaru na głównej (formularz GET) od razu pokazuje ten rozmiar. W en i de nazwy parametrów i wartości
 * osi są przetłumaczone (/en/tyres?size=…&axle=drive&rim=22.5), rozmiar i obręcz zapisane jak w pl.
 */
export function KatalogRozmiarow({ j, grupy, osie }: { j: Jezyk; grupy: Grupa[]; osie: Os[] }) {
  const t = slownik(j);
  const k = t.katalog;
  const par = PARAMETRY[j];
  const osWAdresie = OS_W_ADRESIE[j];
  const [os, ustawOs] = useState<FiltrOsi>("dowolna");
  const [obr, ustawObr] = useState<string>("");
  const [rozm, ustawRozm] = useState<string>("");
  const [zAdresu, ustawZAdresu] = useState(false);

  const wszystkie = [...new Set(grupy.flatMap((g) => g.wiersze.map((w) => w.rozmiar)))].sort(porzadekRozmiarow);
  const filtryOsi: FiltrOsi[] = ["dowolna", ...osie.filter((o) => o !== "wszystkie")];

  // Start z adresu (po hydratacji, żeby HTML z builda był pełny).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const r = p.get(par.rozmiar) ?? "";
    const o = osie.find((x) => osWAdresie[x] === p.get(par.os));
    const ob = p.get(par.obrecz) ?? "";
    /* eslint-disable react-hooks/set-state-in-effect -- jednorazowy odczyt stanu z adresu po hydratacji */
    if (wszystkie.some((x) => slug(x) === r)) ustawRozm(r);
    if (o) ustawOs(o);
    if (grupy.some((g) => g.obrecz === ob)) ustawObr(ob);
    ustawZAdresu(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps -- tylko przy wejściu na stronę
  }, []);

  // Wstępny filtr z HTML (FILTR_WSTEPNY w opony/page.tsx) ukrywał wiersze przed hydratacją; teraz robi to React.
  useLayoutEffect(() => {
    if (zAdresu) document.getElementById("filtr-wstepny")?.remove();
  }, [zAdresu]);

  // Zapis stanu w adresie bez przeładowania i bez nowego wpisu w historii.
  useEffect(() => {
    const p = new URLSearchParams();
    if (os !== "dowolna") p.set(par.os, osWAdresie[os]);
    if (obr) p.set(par.obrecz, obr);
    if (rozm) p.set(par.rozmiar, rozm);
    const q = p.toString();
    window.history.replaceState(null, "", q ? `?${q}${window.location.hash}` : window.location.pathname);
  }, [os, obr, rozm, par, osWAdresie]);

  const pasuje = (w: WierszZModelem) =>
    (os === "dowolna" || w.osie.includes(os) || w.osie.includes("wszystkie")) && (!rozm || slug(w.rozmiar) === rozm);
  const widoczne = grupy
    .filter((g) => !obr || g.obrecz === obr)
    .map((g) => ({ ...g, wiersze: g.wiersze.filter(pasuje) }))
    .filter((g) => g.wiersze.length);
  const ile = widoczne.reduce((n, g) => n + g.wiersze.length, 0);
  const filtrowane = os !== "dowolna" || obr || rozm;
  const wyczysc = () => {
    ustawOs("dowolna");
    ustawObr("");
    ustawRozm("");
  };

  return (
    <>
      <div className="grid items-center gap-x-4 gap-y-2 rounded-karta bg-plyta px-5 py-5 md:grid-cols-[5rem_1fr] md:px-7 md:py-6">
        <span id="filtr-rozmiar" className="text-maly text-cichy">
          {k.rozmiar}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-labelledby="filtr-rozmiar"
            value={rozm}
            onChange={(e) => {
              ustawRozm(e.target.value);
              if (e.target.value) ustawObr("");
            }}
            className="strzalka min-h-11 cursor-pointer rounded-pigulka border border-linia-mocna bg-plyta-2 pl-4 font-bold tabular-nums hover:border-tekst"
          >
            <option value="">{k.wszystkie}</option>
            {wszystkie.map((r) => (
              <option key={r} value={slug(r)}>
                {pokazRozmiar(r)}
              </option>
            ))}
          </select>
        </div>
        <span id="filtr-os" className="text-maly text-cichy max-md:mt-2">
          {k.os}
        </span>
        <div role="group" aria-labelledby="filtr-os" className="flex flex-wrap gap-2">
          {filtryOsi.map((f) => (
            <button key={f} type="button" aria-pressed={os === f} onClick={() => ustawOs(f)} className={PRZYCISK}>
              <PiktogramOsi osie={[f === "dowolna" ? "wszystkie" : f]} className="mr-2.5 h-5 w-auto" />
              {f === "dowolna" ? k.wszystkie : t.os.nazwa[f]}
            </button>
          ))}
        </div>
        <span id="filtr-obrecz" className="text-maly text-cichy max-md:mt-2">
          {k.obrecz}
        </span>
        <div role="group" aria-labelledby="filtr-obrecz" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!obr} onClick={() => ustawObr("")} className={PRZYCISK}>
            {k.wszystkie}
          </button>
          {grupy.map((g) => (
            <button
              key={g.obrecz}
              type="button"
              aria-pressed={obr === g.obrecz}
              onClick={() => {
                ustawObr(g.obrecz);
                ustawRozm("");
              }}
              className={`${PRZYCISK} tabular-nums`}
            >
              {cale(g.obrecz, j)}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 px-1 text-maly text-cichy">
        <p aria-live="polite">{t.pozycji(ile)}</p>
        {filtrowane && (
          <button type="button" onClick={wyczysc} className="underline underline-offset-2 hover:text-tekst">
            {k.pokazWszystkie}
          </button>
        )}
        <a href={`#${KOTWICE[j].legenda}`} className="text-marka-jasna underline underline-offset-4 hover:decoration-2">
          {k.jakCzytac}
        </a>
      </div>

      {widoczne.map((g) => (
        <section
          key={g.obrecz}
          id={kotwicaObreczy(g.obrecz)}
          data-grupa=""
          data-obrecz={g.obrecz}
          data-rozmiary={[...new Set(g.wiersze.map((w) => slug(w.rozmiar)))].join(" ")}
          data-osie={[...new Set(g.wiersze.flatMap((w) => w.osie))].join(" ")}
          aria-labelledby={`${kotwicaObreczy(g.obrecz)}-t`}
          className="scroll-mt-4 pt-8"
        >
          <h2 id={`${kotwicaObreczy(g.obrecz)}-t`} className="mb-4 text-naglowek font-bold">
            {t.obrecz(cale(g.obrecz, j))}
          </h2>
          <TabelaRozmiarow j={j} wiersze={g.wiersze} podpis={k.podpis(cale(g.obrecz, j))} zModelem kotwice />
        </section>
      ))}
      {!ile && (
        <p className="pt-8">
          {bezLamaniaMarki(k.brak)}{" "}
          <button type="button" onClick={wyczysc} className="font-bold text-marka-jasna underline underline-offset-4 hover:decoration-2">
            {k.pokazWszystkie}
          </button>
        </p>
      )}
    </>
  );
}
