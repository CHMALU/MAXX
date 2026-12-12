import { notFound } from "next/navigation";
import { type Jezyk, OBCE, SEGMENT_OPON } from "./adresy";

/** Język z parametru [lang] (tylko en i de; pl nie ma prefiksu). */
export function jezyk(lang: string): Jezyk {
  if (!(OBCE as readonly string[]).includes(lang)) notFound();
  return lang as Jezyk;
}

/** Język z [lang] i sprawdzenie, że [opony] to segment tego języka (/en/tyres, a nie /en/reifen). */
export function segment(lang: string, opony: string): Jezyk {
  const j = jezyk(lang);
  if (SEGMENT_OPON[j] !== opony) notFound();
  return j;
}
