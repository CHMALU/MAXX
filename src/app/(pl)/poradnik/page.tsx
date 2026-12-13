import { metaPoradnika, Poradnik } from "@/widoki/Poradnik";

export const metadata = metaPoradnika();

export default function Strona() {
  return <Poradnik />;
}
