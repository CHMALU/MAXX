import { Obraz } from "@/components/Obraz";
import { PasFabryki } from "@/components/PasFabryki";
import { FilmFabryki } from "@/components/FilmFabryki";

// Kadry z filmu producenta (zasoby/biblioteka/README.md) w kolejności produkcji. Proporcje mieszane (panorama,
// pion, kwadrat), więc pas ma rytm zamiast rzędu jednakowych pudełek. Kadry z twarzami pracowników pominięte.
const KADRY: { nazwa: string; alt: string; proporcja: number; pozycja?: string }[] = [
  { nazwa: "fabryka-surowce-swiatlo", alt: "Hala w ciepłym świetle z okien, worki z surowcami", proporcja: 16 / 9 },
  { nazwa: "fabryka-hala-opony", alt: "Hala z paletami pasów mieszanki gumowej", proporcja: 4 / 5, pozycja: "60%" },
  {
    nazwa: "fabryka-skladanie-opony",
    alt: "Pracownik przy maszynie konfekcyjnej układa warstwy gumy na bębnie",
    proporcja: 3 / 2,
  },
  { nazwa: "fabryka-beben-konfekcyjny", alt: "Bęben konfekcyjny z bliska", proporcja: 4 / 5, pozycja: "40%" },
  { nazwa: "fabryka-wulkanizacja-zblizenie", alt: "Prasy wulkanizacyjne i surowe opony z bliska", proporcja: 1 },
  { nazwa: "fabryka-opona-w-formie", alt: "Opona w otwartej formie wulkanizacyjnej", proporcja: 4 / 5, pozycja: "35%" },
  { nazwa: "fabryka-prasy-wulkanizacyjne", alt: "Rząd pras wulkanizacyjnych z oponami", proporcja: 3 / 2 },
  { nazwa: "fabryka-hala-prasy-opony", alt: "Długa hala z rzędem pras i oponami przy linii", proporcja: 16 / 9 },
  { nazwa: "fabryka-hala-linia", alt: "Linia produkcyjna w dużej hali", proporcja: 1 },
  { nazwa: "fabryka-opony-na-regale", alt: "Gotowe opony na pochyłym przenośniku w hali", proporcja: 16 / 9 },
  { nazwa: "fabryka-kontenery-wysylka", alt: "Ciągniki z kontenerami przed magazynem", proporcja: 3 / 2 },
];

// Wysokość pasa: telefon 11 rem (176 px), od md 18 rem (288 px).
const kadr = (k: (typeof KADRY)[number], kopia: boolean) => (
  <li
    key={`${kopia ? "k-" : ""}${k.nazwa}`}
    aria-hidden={kopia || undefined}
    className={`h-44 shrink-0 md:h-72 ${kopia ? "pas-kopia" : ""}`}
    style={{ aspectRatio: k.proporcja }}
  >
    <Obraz
      nazwa={k.nazwa}
      alt={kopia ? "" : k.alt}
      sizes={`(min-width: 48rem) ${Math.round(288 * k.proporcja)}px, ${Math.round(176 * k.proporcja)}px`}
      className="h-full w-full rounded-zdjecie object-cover"
      style={k.pozycja ? { objectPosition: `${k.pozycja} 50%` } : undefined}
    />
  </li>
);

/** Z fabryki: kadry z filmu producenta jako przesuwający się pas i film na żądanie. */
export function ZFabryki() {
  return (
    <section aria-labelledby="fabryka-t" className="py-16 md:py-24">
      <div className="mx-auto flex max-w-strona flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <h2 id="fabryka-t" className="text-naglowek font-bold">
            Z&nbsp;fabryki producenta
          </h2>
          <p className="mt-3 max-w-[50ch] text-cichy">
            Mieszanka gumowa, konfekcja na bębnie, prasy wulkanizacyjne, magazyn i&nbsp;wysyłka w&nbsp;kontenerach:
            kadry z&nbsp;filmu producenta opon MÄXX.
          </p>
        </div>
        <div className="shrink-0">
          <FilmFabryki plakat="/obrazy/fabryka-opony-na-regale-720.webp" opis="Film producenta opon MÄXX" />
        </div>
      </div>
      <div className="mt-9 md:mt-12">
        <PasFabryki
          podpis="Kadry z filmu producenta"
          kadry={KADRY.map((k) => kadr(k, false))}
          kopia={KADRY.map((k) => kadr(k, true))}
        />
      </div>
    </section>
  );
}
