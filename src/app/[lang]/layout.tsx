import "../globals.css";
import { OBCE } from "@/i18n/adresy";
import { jezyk } from "@/i18n/jezyk";
import { metadaneSzkieletu, Szkielet, VIEWPORT } from "@/widoki/Szkielet";

// Root layout wersji en i de (/en, /de): własny <html lang>. Tylko te dwa języki (dynamicParams = false), pl jest
// w app/(pl) bez prefiksu.
export const dynamicParams = false;
export const generateStaticParams = () => OBCE.map((lang) => ({ lang }));
export const viewport = VIEWPORT;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">) {
  return metadaneSzkieletu(jezyk((await params).lang));
}

export default async function UkladObcy({ children, params }: LayoutProps<"/[lang]">) {
  return <Szkielet j={jezyk((await params).lang)}>{children}</Szkielet>;
}
