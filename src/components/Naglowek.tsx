import Link from "next/link";
import { IMPORTER } from "@/lib/strona";

const LINKI = [
  { href: "/#osie", tekst: "Modele" },
  { href: "/opony", tekst: "Rozmiary" },
  { href: "/#kontakt", tekst: "Kontakt" },
];

export function Naglowek() {
  const tel = IMPORTER.telefony[0];
  return (
    <header className="border-b border-linia bg-bialy">
      <div className="mx-auto flex max-w-strona flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4 md:px-8">
        <Link href="/" className="shrink-0" aria-label="MÄXX, strona główna">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="" width={166} height={30} className="h-5 w-auto md:h-6" />
        </Link>
        <nav aria-label="Główna" className="order-3 w-full md:order-none md:w-auto">
          <ul className="flex gap-6 font-medium">
            {LINKI.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1 underline-offset-4 hover:underline">
                  {l.tekst}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={tel.href}
          className="ml-auto inline-flex items-center gap-2 font-semibold whitespace-nowrap tabular-nums hover:text-marka"
        >
          <span className="hidden font-normal text-cichy sm:inline">Importer:</span>
          {tel.wyswietl}
        </a>
      </div>
    </header>
  );
}
