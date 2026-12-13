"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type Wariant = "telefon" | "desktop";

// Pętla z filmu producenta w tonie postera (scripts/film-hero.mjs): pierwszy kadr to poster, więc zdjęcie
// zamienia się w film bez skoku. Telefon dostaje środek kadru (360 px z 720), który i tak widać w pionie.
const PLIKI: Record<Wariant, { src: string; szer: number; klasa: string }> = {
  telefon: {
    src: "/film/hero-hala-360",
    szer: 360,
    // Odrobinę ciemniej niż poster (brightness-130): jasne kadry pętli dawały pod leadem 4,47:1
    // (scripts/kontrast-filmu.mjs); różnicę przykrywa przenikanie przy starcie filmu.
    klasa: "inset-0 size-full object-[57.5%_70%] brightness-[1.2]",
  },
  desktop: {
    src: "/film/hero-hala-720",
    szer: 720,
    klasa: "inset-y-0 left-[-24%] h-full w-[124%] max-w-none object-[64%_46%]",
  },
};

const SZEROKI = "(min-width: 48rem)";

/**
 * Tło pierwszego ekranu: poster (zdjęcie hali, `children`) zostaje elementem LCP, a film wczytuje się dopiero po
 * załadowaniu strony, w wolnej chwili, i wchodzi przenikaniem, gdy ruszy. Bez filmu przy prefers-reduced-motion
 * i oszczędzaniu danych (Save-Data); poza ekranem stoi. Przycisk pauzy (WCAG 2.2.2: ruch dłuższy niż 5 s) jest
 * tylko wtedy, gdy film jest.
 */
export function FilmHero({
  className,
  children,
  nakladka,
  napisy,
}: {
  className: string;
  children: ReactNode;
  nakladka: ReactNode;
  napisy: { zatrzymaj: string; wznow: string };
}) {
  const film = useRef<HTMLVideoElement>(null);
  const [wariant, ustawWariant] = useState<Wariant | null>(null);
  const [gra, ustawGra] = useState(false);
  const [zatrzymany, ustawZatrzymany] = useState(false);
  const [naEkranie, ustawNaEkranie] = useState(true);

  // Wybór wariantu po załadowaniu strony; zmiana preferencji ruchu albo szerokości w trakcie też działa.
  useEffect(() => {
    const ruch = matchMedia("(prefers-reduced-motion: reduce)");
    const szeroki = matchMedia(SZEROKI);
    const polaczenie = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (polaczenie?.saveData || matchMedia("(prefers-reduced-data: reduce)").matches) return;
    let gotowe = false;
    const wybierz = () => {
      if (!gotowe) return;
      if (ruch.matches) {
        ustawWariant(null);
        ustawGra(false);
      } else ustawWariant(szeroki.matches ? "desktop" : "telefon");
    };
    const start = () => {
      const bezczynnie = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300));
      bezczynnie(() => {
        gotowe = true;
        wybierz();
      });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    ruch.addEventListener("change", wybierz);
    szeroki.addEventListener("change", wybierz);
    return () => {
      gotowe = false;
      window.removeEventListener("load", start);
      ruch.removeEventListener("change", wybierz);
      szeroki.removeEventListener("change", wybierz);
    };
  }, []);

  // Poza ekranem stoi.
  useEffect(() => {
    const el = film.current;
    if (!el) return;
    const obserwator = new IntersectionObserver(([wpis]) => ustawNaEkranie(wpis.isIntersecting));
    obserwator.observe(el);
    return () => obserwator.disconnect();
  }, [wariant]);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    if (naEkranie && !zatrzymany) {
      // React nie ustawia `muted` przy pierwszym renderze; bez tego Safari nie pozwoli odtworzyć filmu.
      el.muted = true;
      el.defaultMuted = true;
      el.play().catch(() => {
        // Odtwarzanie zablokowane (np. tryb oszczędzania energii): zostaje poster.
      });
    } else el.pause();
  }, [wariant, naEkranie, zatrzymany]);

  const plik = wariant ? PLIKI[wariant] : null;
  return (
    <>
      <div aria-hidden="true" className={className}>
        {children}
        {plik && (
          <video
            key={wariant}
            ref={film}
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            width={plik.szer}
            height={406}
            onLoadStart={() => ustawGra(false)}
            onPlaying={() => ustawGra(true)}
            className={`absolute object-cover transition-opacity duration-700 ${plik.klasa} ${gra ? "opacity-100" : "opacity-0"}`}
          >
            <source src={`${plik.src}.webm`} type="video/webm; codecs=vp9" />
            <source src={`${plik.src}.mp4`} type="video/mp4" />
          </video>
        )}
        {nakladka}
      </div>
      {plik && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto flex max-w-strona justify-end px-2 md:px-5">
            <button
              type="button"
              onClick={() => ustawZatrzymany((z) => !z)}
              aria-label={zatrzymany ? napisy.wznow : napisy.zatrzymaj}
              title={zatrzymany ? napisy.wznow : napisy.zatrzymaj}
              className="pointer-events-auto inline-flex size-11 items-center justify-center rounded-pigulka border border-linia-mocna/70 bg-noc/50 text-cichy transition-colors hover:border-tekst hover:text-tekst"
            >
              <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 fill-current">
                {zatrzymany ? <path d="M2 1l9 5-9 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
