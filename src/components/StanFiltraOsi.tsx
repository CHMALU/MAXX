"use client";

import { useEffect, useState } from "react";
import { OS_NAZWA } from "@/dane/osie";
import type { Os } from "@/dane/typy";
import { odmiana } from "@/lib/format";

const Z_KOTWICY: Record<string, Os> = { prowadzaca: "prowadząca", napedowa: "napędowa", naczepa: "naczepa" };

/**
 * Dodatek do filtra osi z CSS (globals.css): aria-current na wybranej pigułce i komunikat dla czytnika ekranu
 * po zmianie filtra. Samo filtrowanie robi :has(:target), więc bez JS strona działa tak samo.
 */
export function StanFiltraOsi() {
  const [komunikat, ustawKomunikat] = useState("");
  useEffect(() => {
    const zaznacz = (ogloszenie: boolean) => {
      const kotwica = window.location.hash.slice(1);
      const aktywny = Z_KOTWICY[kotwica] ? kotwica : "biezniki";
      document.querySelectorAll<HTMLElement>("#biezniki [data-filtr]").forEach((a) => {
        if (a.dataset.filtr === aktywny) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      if (!ogloszenie) return;
      const ile = [...document.querySelectorAll<HTMLElement>("#biezniki li[data-osie]")].filter(
        (li) => li.offsetParent !== null,
      ).length;
      const os = Z_KOTWICY[kotwica];
      ustawKomunikat(
        `${odmiana(ile, ["bieżnik", "bieżniki", "bieżników"])}${os ? `: ${OS_NAZWA[os]}` : ", wszystkie osie"}`,
      );
    };
    zaznacz(false);
    const naZmiane = () => zaznacz(true);
    window.addEventListener("hashchange", naZmiane);
    return () => window.removeEventListener("hashchange", naZmiane);
  }, []);
  return (
    <p aria-live="polite" className="sr-only">
      {komunikat}
    </p>
  );
}
