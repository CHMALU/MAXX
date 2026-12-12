import { jezyk, segment } from "@/i18n/jezyk";
import { SEGMENT_OPON } from "@/i18n/adresy";
import { metaModelu, SLUGI, StronaModelu } from "@/widoki/StronaModelu";

// /en/tyres/mt3420, /de/reifen/mt3420: slug modelu jak w pl. [lang] przychodzi z layoutu, segment listy dokładamy tu.
export const dynamicParams = false;
export const generateStaticParams = async ({ params }: { params: { lang: string } }) =>
  SLUGI.map((model) => ({ opony: SEGMENT_OPON[jezyk(params.lang)], model }));

export async function generateMetadata({ params }: PageProps<"/[lang]/[opony]/[model]">) {
  const p = await params;
  return metaModelu(segment(p.lang, p.opony), p.model);
}

export default async function Strona({ params }: PageProps<"/[lang]/[opony]/[model]">) {
  const p = await params;
  return <StronaModelu j={segment(p.lang, p.opony)} slug={p.model} />;
}
