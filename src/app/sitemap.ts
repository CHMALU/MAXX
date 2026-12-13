import type { MetadataRoute } from "next";
import { MODELE } from "@/dane/modele";
import { ARTYKULY } from "@/dane/poradnik";
import { adres, artykulu, GLOWNA, JEZYKI, modelu, PORADNIK, ROZMIARY, type Strona, wersje } from "@/i18n/adresy";

export const dynamic = "force-static";

// Każda strona w każdym języku jako osobny wpis z pełną mapą wersji (łącznie z sobą i x-default), bo Google wymaga,
// żeby każda wersja wymieniała wszystkie. Bez lastModified: nie mamy prawdziwej daty zmiany danych każdej strony.
// Poradnik jest tylko po polsku: wpisy bez hreflang.
export default function sitemap(): MetadataRoute.Sitemap {
  const strony: Strona[] = [GLOWNA, ROZMIARY, ...MODELE.map((m) => modelu(m.slug))];
  return [
    ...strony.flatMap((s) => JEZYKI.map((j) => ({ url: adres(j, s), alternates: { languages: wersje(s) } }))),
    ...[PORADNIK, ...ARTYKULY.map((a) => artykulu(a.slug))].map((s) => ({ url: adres("pl", s) })),
  ];
}
