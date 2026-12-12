"use client";

import { useEffect, useState } from "react";

/**
 * Dodatek do filtra osi z CSS (globals.css): aria-current na wybranej pigułce i komunikat dla czytnika ekranu
 * po zmianie filtra. Samo filtrowanie robi :has(:target), więc bez JS strona działa tak samo.
 * `kotwice`: kotwica z adresu w języku strony → klucz filtra (data-filtr); `komunikaty`: klucz → tekst.
 */
export function StanFiltraOsi({ kotwice, komunikaty }: { kotwice: Record<string, string>; komunikaty: Record<string, string> }) {
  const [komunikat, ustawKomunikat] = useState("");
  useEffect(() => {
    const zaznacz = (ogloszenie: boolean) => {
      const aktywny = kotwice[window.location.hash.slice(1)] ?? "biezniki";
      document.querySelectorAll<HTMLElement>("[data-przeglad-osi] [data-filtr]").forEach((a) => {
        if (a.dataset.filtr === aktywny) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      if (ogloszenie) ustawKomunikat(komunikaty[aktywny] ?? "");
    };
    zaznacz(false);
    const naZmiane = () => zaznacz(true);
    window.addEventListener("hashchange", naZmiane);
    return () => window.removeEventListener("hashchange", naZmiane);
  }, [kotwice, komunikaty]);
  return (
    <p aria-live="polite" className="sr-only">
      {komunikat}
    </p>
  );
}
