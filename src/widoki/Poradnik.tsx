// Poradnik (tylko pl): lista artykułów i artykuł. Teksty w src/dane/poradnik.ts (Markdown, src/lib/markdown.tsx).
import type { Metadata } from "next";
import Link from "next/link";
import { KartaBieznika } from "@/components/KartaBieznika";
import { Kontakt } from "@/components/Kontakt";
import { MODELE } from "@/dane/modele";
import type { Artykul as DaneArtykulu } from "@/dane/poradnik";
import { ARTYKULY, PORADNIK_TEKSTY as T } from "@/dane/poradnik";
import { artykulu, GLOWNA, PORADNIK, sciezka } from "@/i18n/adresy";
import { Markdown } from "@/lib/markdown";
import { jsonLd, ldArtykul, ldPoradnik, metadanePoradnika } from "@/lib/seo";

export const metaPoradnika = (): Metadata => metadanePoradnika(PORADNIK, { tytul: T.metaTytul, opis: T.metaOpis });
export const metaArtykulu = (a: DaneArtykulu): Metadata =>
  metadanePoradnika(artykulu(a.slug), { tytul: a.tytul, opis: a.metaOpis });

function Okruszki({ a }: { a?: DaneArtykulu }) {
  return (
    <nav aria-label={T.okruszki} className="pt-3 text-maly text-cichy md:pt-2">
      <Link href={sciezka("pl", GLOWNA)} className="inline-block py-2 hover:text-tekst hover:underline">
        MÄXX
      </Link>
      <span aria-hidden="true"> / </span>
      {a ? (
        <>
          <Link href={sciezka("pl", PORADNIK)} className="inline-block py-2 hover:text-tekst hover:underline">
            {T.tytul}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{a.tytul}</span>
        </>
      ) : (
        <span aria-current="page">{T.tytul}</span>
      )}
    </nav>
  );
}

/** Karty artykułów na płycie: cała karta jest odnośnikiem (link w nagłówku rozciągnięty na kartę). */
export function KartyArtykulow({ artykuly, poziom }: { artykuly: DaneArtykulu[]; poziom: "h2" | "h3" }) {
  const N = poziom;
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
      {artykuly.map((a) => (
        <li
          key={a.slug}
          className="group relative flex flex-col rounded-karta bg-plyta-2 p-6 outline-offset-4 outline-marka-jasna transition-colors has-[a:focus-visible]:outline-2 hover:bg-[#222631] md:p-8"
        >
          <N className="text-nazwa leading-tight font-bold">
            <Link
              href={sciezka("pl", artykulu(a.slug))}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {a.tytul}
            </Link>
          </N>
          <p className="mt-3 text-cichy">{a.lead}</p>
          <p className="mt-auto pt-5 font-bold text-marka-jasna">
            <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">{T.czytaj}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** /poradnik */
export function Poradnik() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ldPoradnik())} />
      <div className="mx-auto max-w-strona px-5 pb-6 md:px-8">
        <Okruszki />
        <h1 className="mt-6 text-tytul font-normal tracking-[-0.005em] md:mt-10">{T.tytul}</h1>
        <p className="mt-3 max-w-[56ch] text-cichy md:mt-4 md:text-wiekszy">{T.lead}</p>
        <div className="mt-10 md:mt-14">
          <KartyArtykulow artykuly={ARTYKULY} poziom="h2" />
        </div>
      </div>
      <Kontakt j="pl" />
    </>
  );
}

/** /poradnik/<slug>: treść, opony z artykułu (karty bieżników z linkami do modeli), inne teksty, kontakt. */
export function Artykul({ a }: { a: DaneArtykulu }) {
  const modele = a.polecane.map((s) => MODELE.find((m) => m.slug === s)).filter((m) => m !== undefined);
  const inne = ARTYKULY.filter((x) => x.slug !== a.slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ldArtykul(a))} />
      <article className="mx-auto max-w-strona px-5 md:px-8">
        <Okruszki a={a} />
        <header className="mt-6 max-w-[68ch] md:mt-10">
          <h1 className="text-tytul font-normal tracking-[-0.005em] text-balance">{a.tytul}</h1>
          <p className="mt-4 text-wiekszy text-cichy">{a.lead}</p>
        </header>
        <div className="artykul mt-8 md:mt-10">
          <Markdown tekst={a.tresc} />
        </div>
      </article>

      <nav aria-labelledby="poradnik-modele" className="mx-auto max-w-strona px-5 pt-14 md:px-8 md:pt-20">
        <h2 id="poradnik-modele" className="text-naglowek font-bold">
          {T.modeleTytul}
        </h2>
        <ul className="-mx-5 mt-6 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
          {modele.map((m) => (
            <li key={m.slug} className="w-40 shrink-0 snap-start md:w-auto">
              <KartaBieznika m={m} j="pl" maly />
            </li>
          ))}
        </ul>
      </nav>

      {inne.length > 0 && (
        <section aria-labelledby="poradnik-inne" className="mx-auto max-w-strona px-5 pt-14 md:px-8 md:pt-20">
          <h2 id="poradnik-inne" className="text-naglowek font-bold">
            {T.inne}
          </h2>
          <div className="mt-6">
            <KartyArtykulow artykuly={inne} poziom="h3" />
          </div>
        </section>
      )}
      <Kontakt j="pl" />
    </>
  );
}
