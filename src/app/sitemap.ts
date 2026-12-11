import type { MetadataRoute } from "next";
import { MODELE } from "@/dane/modele";
import { STRONA } from "@/lib/strona";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const adresy = ["", "/opony", ...MODELE.map((m) => `/opony/${m.slug}`)];
  return adresy.map((a) => ({ url: `${STRONA.url}${a}` }));
}
