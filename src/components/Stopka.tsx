import Link from "next/link";
import { IMPORTER } from "@/lib/strona";
import { sierotki } from "@/lib/typografia";

/** Stopka. Pełny kontakt jest w sekcji Kontakt nad nią (na każdej stronie), tu tylko skrót i linki. */
export function Stopka() {
  return (
    <footer className="bg-noc text-noc-tekst [&_:focus-visible]:outline-bialy">
      <div className="mx-auto flex max-w-strona flex-col gap-8 px-5 py-10 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo-jasne.svg" alt="MÄXX" width={166} height={30} className="h-5 w-auto" />
          <p className="mt-4 max-w-[40ch]">
            Importer: {sierotki(IMPORTER.nazwa)}, Żary.{" "}
            <a href={IMPORTER.mapa} className="underline underline-offset-2 hover:text-bialy">
              Mapa
            </a>
          </p>
        </div>
        <ul className="space-y-1">
          <li>
            <Link href="/opony" className="inline-block py-1 hover:text-bialy hover:underline">
              Wszystkie rozmiary
            </Link>
          </li>
          <li>
            <a href={IMPORTER.www} className="inline-block py-1 hover:text-bialy hover:underline">
              chmal.pl
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
