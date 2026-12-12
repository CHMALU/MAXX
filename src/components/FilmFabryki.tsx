"use client";

import { useRef, useState } from "react";

const FILM = "/film/maxx-fabryka.mp4";

/**
 * Film producenta na żądanie: przycisk otwiera <dialog> z <video>. Wideo powstaje dopiero po otwarciu
 * (bez pobierania filmu i plakatu wcześniej). Bez JS link prowadzi prosto do pliku MP4.
 */
export function FilmFabryki({
  plakat,
  opis,
  napisy,
}: {
  plakat: string;
  opis: string;
  napisy: { obejrzyj: string; czas: string; zamknij: string };
}) {
  const okno = useRef<HTMLDialogElement>(null);
  const [otwarte, ustawOtwarte] = useState(false);
  return (
    <>
      <a
        href={FILM}
        onClick={(e) => {
          e.preventDefault();
          ustawOtwarte(true);
          okno.current?.showModal();
        }}
        className="inline-flex min-h-12 items-center gap-3 rounded-pigulka bg-tekst py-1.5 pr-6 pl-1.5 font-bold text-noc transition-colors hover:bg-bialy"
      >
        <span className="grid size-9 place-items-center rounded-pigulka bg-marka text-bialy">
          <svg viewBox="0 0 12 12" aria-hidden="true" className="ml-0.5 size-3 fill-current">
            <path d="M2 1l9 5-9 5z" />
          </svg>
        </span>
        {napisy.obejrzyj} <span className="font-normal">{napisy.czas}</span>
      </a>
      <dialog
        ref={okno}
        aria-labelledby="film-t"
        onClose={() => ustawOtwarte(false)}
        className="m-auto w-[min(60rem,calc(100%-1.5rem))] rounded-plyta bg-plyta p-3 text-tekst backdrop:bg-noc/85 md:p-5"
      >
        <div className="flex items-center justify-between gap-4 pb-3 pl-2 md:pl-1">
          <h2 id="film-t" className="font-bold">
            {opis}
          </h2>
          <button
            type="button"
            onClick={() => okno.current?.close()}
            className="min-h-11 rounded-pigulka border border-linia-mocna px-5 font-bold hover:border-tekst"
          >
            {napisy.zamknij}
          </button>
        </div>
        {otwarte && (
          <video
            controls
            autoPlay
            playsInline
            preload="none"
            poster={plakat}
            width={720}
            height={406}
            className="block h-auto w-full rounded-zdjecie bg-noc"
          >
            <source src={FILM} type="video/mp4" />
          </video>
        )}
      </dialog>
    </>
  );
}
