import { Obraz } from "@/components/Obraz";
import { PasFabryki } from "@/components/PasFabryki";
import { FilmFabryki } from "@/components/FilmFabryki";
import type { Jezyk } from "@/i18n/adresy";
import { slownik } from "@/i18n/slownik";
import { bezLamaniaMarki } from "@/lib/marka";

// Kadry z filmu producenta (zasoby/biblioteka/README.md) w kolejności produkcji. Proporcje mieszane (panorama,
// pion, kwadrat), więc pas ma rytm zamiast rzędu jednakowych pudełek. Kadry z twarzami pracowników pominięte.
// Opisy (alt) w słowniku: src/i18n/slownik.ts, `fabryka.kadry`.
const KADRY: { nazwa: string; proporcja: number; pozycja?: string }[] = [
  { nazwa: "fabryka-surowce-swiatlo", proporcja: 16 / 9 },
  { nazwa: "fabryka-hala-opony", proporcja: 4 / 5, pozycja: "60%" },
  { nazwa: "fabryka-skladanie-opony", proporcja: 3 / 2 },
  { nazwa: "fabryka-beben-konfekcyjny", proporcja: 4 / 5, pozycja: "40%" },
  { nazwa: "fabryka-wulkanizacja-zblizenie", proporcja: 1 },
  { nazwa: "fabryka-opona-w-formie", proporcja: 4 / 5, pozycja: "35%" },
  { nazwa: "fabryka-prasy-wulkanizacyjne", proporcja: 3 / 2 },
  { nazwa: "fabryka-hala-prasy-opony", proporcja: 16 / 9 },
  { nazwa: "fabryka-hala-linia", proporcja: 1 },
  { nazwa: "fabryka-opony-na-regale", proporcja: 16 / 9 },
  { nazwa: "fabryka-kontenery-wysylka", proporcja: 3 / 2 },
];

// Wysokość pasa: telefon 11 rem (176 px), od md 18 rem (288 px).
const kadr = (k: (typeof KADRY)[number], alt: string, kopia: boolean) => (
  <li
    key={`${kopia ? "k-" : ""}${k.nazwa}`}
    aria-hidden={kopia || undefined}
    className={`h-44 shrink-0 md:h-72 ${kopia ? "pas-kopia" : ""}`}
    style={{ aspectRatio: k.proporcja }}
  >
    <Obraz
      nazwa={k.nazwa}
      alt={kopia ? "" : alt}
      sizes={`(min-width: 48rem) ${Math.round(288 * k.proporcja)}px, ${Math.round(176 * k.proporcja)}px`}
      className="h-full w-full rounded-zdjecie object-cover"
      style={k.pozycja ? { objectPosition: `${k.pozycja} 50%` } : undefined}
    />
  </li>
);

/** Z fabryki: kadry z filmu producenta jako przesuwający się pas i film na żądanie. */
export function ZFabryki({ j }: { j: Jezyk }) {
  const t = slownik(j).fabryka;
  const alt = (nazwa: string) => {
    if (!t.kadry[nazwa]) throw new Error(`Brak opisu kadru ${nazwa} (${j})`);
    return t.kadry[nazwa];
  };
  return (
    <section aria-labelledby="fabryka-t" className="py-16 md:py-24">
      <div className="mx-auto flex max-w-strona flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <h2 id="fabryka-t" className="text-naglowek font-bold">
            {t.tytul}
          </h2>
          <p className="mt-3 max-w-[50ch] text-cichy">{bezLamaniaMarki(t.tekst)}</p>
        </div>
        <div className="shrink-0">
          <FilmFabryki
            plakat="/obrazy/fabryka-opony-na-regale-720.webp"
            opis={t.film}
            napisy={{ obejrzyj: t.obejrzyj, czas: t.czas, zamknij: t.zamknij }}
          />
        </div>
      </div>
      <div className="mt-9 md:mt-12">
        <PasFabryki
          podpis={t.podpis}
          napisy={{ zatrzymaj: t.zatrzymaj, wznow: t.wznow }}
          kadry={KADRY.map((k) => kadr(k, alt(k.nazwa), false))}
          kopia={KADRY.map((k) => kadr(k, "", true))}
        />
      </div>
    </section>
  );
}
