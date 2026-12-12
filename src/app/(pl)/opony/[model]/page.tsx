import { metaModelu, SLUGI, StronaModelu } from "@/widoki/StronaModelu";

export const dynamicParams = false;
export const generateStaticParams = () => SLUGI.map((model) => ({ model }));

export async function generateMetadata({ params }: PageProps<"/opony/[model]">) {
  return metaModelu("pl", (await params).model);
}

export default async function Strona({ params }: PageProps<"/opony/[model]">) {
  return <StronaModelu j="pl" slug={(await params).model} />;
}
