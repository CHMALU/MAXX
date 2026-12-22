"use client";

import { useEffect, useRef, useState } from "react";

type Grupa = { etykieta: string; rozmiary: { slug: string; napis: string; pokaz: string }[] };

/**
 * Pole rozmiaru pierwszego ekranu (v3): zamiast pigułki z ramką duży zapis rozmiaru na linii, jak na boku opony,
 * i przycisk, który po wyborze mówi, ile bieżników jest w tym rozmiarze („Pokaż 7 bieżników”, liczba z danych).
 * Bez JS to zwykły formularz GET z przyciskiem „Pokaż”.
 */
export function PoleRozmiaru({
  parametr,
  grupy,
  etykieta,
  podpowiedz,
  pokaz,
}: {
  parametr: string;
  grupy: Grupa[];
  etykieta: string;
  podpowiedz: string;
  pokaz: string;
}) {
  const pole = useRef<HTMLSelectElement>(null);
  const [wybrany, ustaw] = useState("");
  // Powrót przyciskiem wstecz: przeglądarka przywraca wybór bez zdarzenia change.
  useEffect(() => ustaw(pole.current?.value ?? ""), []);
  const napis = grupy.flatMap((g) => g.rozmiary).find((r) => r.slug === wybrany)?.pokaz ?? pokaz;
  return (
    <>
      <label htmlFor="rozmiar" className="block font-bold">
        {etykieta}
      </label>
      <div className="mt-1 flex flex-wrap items-end gap-x-6 gap-y-5">
        <select
          ref={pole}
          id="rozmiar"
          name={parametr}
          required
          defaultValue=""
          onChange={(e) => ustaw(e.target.value)}
          className="pole-rozmiaru strzalka min-h-16 min-w-0 flex-[1_1_16rem] cursor-pointer rounded-t-chip border-b-2 border-tekst text-rozmiar font-black tabular-nums transition-colors hover:border-marka-jasna"
        >
          <option value="" disabled>
            {podpowiedz}
          </option>
          {grupy.map((g) => (
            <optgroup key={g.etykieta} label={g.etykieta}>
              {g.rozmiary.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.napis}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <button
          type="submit"
          className="min-h-14 shrink-0 rounded-pigulka bg-marka px-8 text-wiekszy font-bold whitespace-nowrap text-bialy transition-colors hover:bg-marka-hover max-sm:w-full"
        >
          {napis}
        </button>
      </div>
    </>
  );
}
