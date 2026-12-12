import Link from "next/link";

export const metadata = { title: "Nie ma takiej strony" };

export default function NieZnaleziono() {
  return (
    <div className="mx-auto max-w-strona px-5 pt-14 pb-24 text-center md:px-8 md:pt-24 md:pb-32">
      <h1 className="text-tytul font-normal tracking-[-0.005em]">Nie ma takiej strony</h1>
      <p className="mx-auto mt-5 max-w-[44ch] text-wiekszy text-cichy">
        Adres mógł się zmienić przy przebudowie strony. Wszystkie opony MÄXX są w&nbsp;tabeli rozmiarów.
      </p>
      <p className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          href="/opony"
          className="inline-flex min-h-12 items-center rounded-pigulka bg-marka px-7 font-bold text-bialy transition-colors hover:bg-marka-hover"
        >
          Rozmiary
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-pigulka border border-linia-mocna px-7 font-bold transition-colors hover:border-tekst"
        >
          Strona główna
        </Link>
      </p>
    </div>
  );
}
