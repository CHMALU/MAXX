import type { MetadataRoute } from "next";
import { MODELE } from "@/dane/modele";
import { adres, GLOWNA, JEZYKI, modelu, ROZMIARY, type Strona, wersje } from "@/i18n/adresy";

export const dynamic = "force-static";

// Każda strona w każdym języku jako osobny wpis z pełną mapą wersji (łącznie z sobą i x-default), bo Google wymaga,
// żeby każda wersja wymieniała wszystkie. Bez lastModified: nie mamy prawdziwej daty zmiany danych każdej strony.
export default function sitemap(): MetadataRoute.Sitemap {
  const strony: Strona[] = [GLOWNA, ROZMIARY, ...MODELE.map((m) => modelu(m.slug))];
  return strony.flatMap((s) => JEZYKI.map((j) => ({ url: adres(j, s), alternates: { languages: wersje(s) } })));
}
