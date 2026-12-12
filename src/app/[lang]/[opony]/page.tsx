import { jezyk, segment } from "@/i18n/jezyk";
import { SEGMENT_OPON } from "@/i18n/adresy";
import { metaRozmiary, StronaRozmiarow } from "@/widoki/StronaRozmiarow";

// /en/tyres, /de/reifen: segment przetłumaczony, jedna para na język (dynamicParams = false).
export const dynamicParams = false;
export const generateStaticParams = async ({ params }: { params: { lang: string } }) => [
  { opony: SEGMENT_OPON[jezyk(params.lang)] },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/[opony]">) {
  const p = await params;
  return metaRozmiary(segment(p.lang, p.opony));
}

export default async function Strona({ params }: PageProps<"/[lang]/[opony]">) {
  const p = await params;
  return <StronaRozmiarow j={segment(p.lang, p.opony)} />;
}
