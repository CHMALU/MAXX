import "../globals.css";
import { metadaneSzkieletu, Szkielet, VIEWPORT } from "@/widoki/Szkielet";

// Root layout wersji polskiej: adresy bez prefiksu, jak przed wersjami językowymi (301 ze starej strony w .htaccess).
// en i de mają osobny root layout w app/[lang] (inny <html lang>); przejście między nimi to pełne wczytanie strony.
export const metadata = metadaneSzkieletu("pl");
export const viewport = VIEWPORT;

export default function UkladPl({ children }: { children: React.ReactNode }) {
  return <Szkielet j="pl">{children}</Szkielet>;
}
