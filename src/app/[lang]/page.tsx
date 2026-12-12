import { jezyk } from "@/i18n/jezyk";
import { metaGlowna, StronaGlowna } from "@/widoki/StronaGlowna";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  return metaGlowna(jezyk((await params).lang));
}

export default async function Strona({ params }: PageProps<"/[lang]">) {
  return <StronaGlowna j={jezyk((await params).lang)} />;
}
