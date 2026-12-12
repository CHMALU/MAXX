"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Pas kadrów z fabryki: jedyny zaplanowany ruch na stronie (kierunek v2). Przesuwa go CSS (globals.css,
 * .pas-tor); tu tylko zatrzymanie poza ekranem (IntersectionObserver) i przycisk „Zatrzymaj”. Pauza pod
 * kursorem i przy fokusie jest w CSS, a przy prefers-reduced-motion pas stoi i da się go przewinąć.
 */
export function PasFabryki({
  kadry,
  kopia,
  podpis,
  napisy,
}: {
  kadry: ReactNode;
  kopia: ReactNode;
  podpis: string;
  napisy: { zatrzymaj: string; wznow: string };
}) {
  const pas = useRef<HTMLDivElement>(null);
  const [zatrzymany, ustawZatrzymany] = useState(false);
  const [pozaEkranem, ustawPozaEkranem] = useState(false);
  const [zJs, ustawZJs] = useState(false);

  useEffect(() => {
    const el = pas.current;
    if (!el) return;
    ustawZJs(true);
    const obserwator = new IntersectionObserver(([wpis]) => ustawPozaEkranem(!wpis.isIntersecting));
    obserwator.observe(el);
    return () => obserwator.disconnect();
  }, []);

  return (
    <figure>
      <div
        ref={pas}
        role="region"
        aria-label={podpis}
        tabIndex={0}
        data-stoi={zatrzymany || pozaEkranem ? "" : undefined}
        className="pas overflow-hidden outline-offset-[-3px] [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]"
      >
        <ul className="pas-tor flex w-max gap-3 pr-3 md:gap-4 md:pr-4">
          {kadry}
          {kopia}
        </ul>
      </div>
      <figcaption className="mx-auto mt-4 flex max-w-strona flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 text-maly text-cichy md:px-8">
        <span>{podpis}</span>
        {zJs && (
          <button
            type="button"
            onClick={() => ustawZatrzymany((z) => !z)}
            className="pas-przycisk -mr-3 inline-flex min-h-11 items-center gap-2 rounded-pigulka px-3 text-cichy transition-colors hover:text-tekst"
          >
            <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 fill-current">
              {zatrzymany ? <path d="M2 1l9 5-9 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
            </svg>
            {zatrzymany ? napisy.wznow : napisy.zatrzymaj}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
