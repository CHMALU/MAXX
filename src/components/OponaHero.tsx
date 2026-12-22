"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Opona pierwszego ekranu (v3): ogromna, wychodzi poza prawą krawędź. Po wejściu zapala się na niej światło i raz
 * przejeżdża smuga przycięta do kształtu opony (CSS, `maska` = alfa tego samego obrazu), a potem krąg światła idzie
 * za kursorem (`jasna`; tylko mysz; bez pętli i bez pracy, gdy kursor stoi). Przy reduced motion nic się nie rusza.
 */
export function OponaHero({ children, maska, jasna }: { children: ReactNode; maska: string; jasna: string }) {
  const opona = useRef<HTMLDivElement>(null);
  const swiatlo = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = opona.current;
    const sekcja = el?.closest("section");
    if (!el || !sekcja) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ruch = matchMedia("(prefers-reduced-motion: reduce)");
    let klatka = 0;
    const sledz = (e: PointerEvent) => {
      if (ruch.matches) return;
      cancelAnimationFrame(klatka);
      klatka = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--sx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        el.style.setProperty("--sy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
        if (swiatlo.current && !swiatlo.current.style.backgroundImage) swiatlo.current.style.backgroundImage = `url(${jasna})`;
        el.dataset.kursor = "";
      });
    };
    const zgas = () => {
      cancelAnimationFrame(klatka);
      delete el.dataset.kursor;
    };
    sekcja.addEventListener("pointermove", sledz);
    sekcja.addEventListener("pointerleave", zgas);
    return () => {
      cancelAnimationFrame(klatka);
      sekcja.removeEventListener("pointermove", sledz);
      sekcja.removeEventListener("pointerleave", zgas);
    };
  }, [jasna]);
  return (
    <div ref={opona} className="opona-hero relative">
      {children}
      <span ref={swiatlo} aria-hidden="true" className="opona-swiatlo" />
      <span aria-hidden="true" className="opona-smuga" style={{ maskImage: `url(${maska})` }} />
    </div>
  );
}
