import { type Jezyk, KOTWICE } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";

/** Jak czytać oznaczenia w tabelach. Definicje ogólne (norma i etykieta UE), bez twierdzeń o produkcie. */
export function Legenda({ j }: { j: Jezyk }) {
  const t = slownik(j).legenda;
  return (
    <section aria-labelledby={KOTWICE[j].legenda} className="scroll-mt-8 text-maly">
      <h2 id={KOTWICE[j].legenda} className="text-wiekszy font-bold">
        {t.tytul}
      </h2>
      <dl className="mt-4 gap-x-12 border-t border-linia pt-5 md:columns-2 [&>div]:mb-4 [&>div]:break-inside-avoid">
        {t.wpisy.map(([n, opis]) => (
          <div key={n}>
            <dt className="font-bold">{n}</dt>
            <dd className="text-cichy">{opis}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
