import type { Os } from "@/dane/typy";

/**
 * Schemat osi (v3, uwaga Dawida: stare ikonki „wyglądają na losowe”): na każdej etykiecie ten sam zestaw, ciągnik siodłowy
 * z naczepą trzyosiową zwrócony w lewo, i zmienia się tylko to, co znaczy etykieta: koła tej osi są pełne
 * z obwódką światła, a człon pojazdu, do którego należą (ciągnik albo naczepa), jest jaśniejszy. Dwie osie
 * modelu = jeden schemat z dwiema zaznaczonymi. Kolor bryły z currentColor, kolor zaznaczonych kół z `--os`
 * (globals.css: niebieski jasny, na wciśniętej etykiecie biały).
 */
const KOLA: { os: "prowadząca" | "napędowa" | "naczepa"; x: number }[] = [
  { os: "prowadząca", x: 14.5 },
  { os: "napędowa", x: 38.5 },
  { os: "naczepa", x: 81 },
  { os: "naczepa", x: 93.5 },
  { os: "naczepa", x: 106 },
];
const R = 5.2;
const Y = 32.5;

export function PiktogramOsi({ osie, className }: { osie: Os[]; className?: string }) {
  const zaznaczona = (o: Os) => osie.includes("wszystkie") || osie.includes(o);
  const ciagnik = zaznaczona("prowadząca") || zaznaczona("napędowa");
  const naczepa = zaznaczona("naczepa");
  return (
    <svg viewBox="0 0 120 40" aria-hidden="true" focusable="false" fill="currentColor" className={className}>
      {/* Naczepa: skrzynia, rama, podpora. */}
      <g opacity={naczepa ? 0.72 : 0.3}>
        <rect x="29" y="2" width="89" height="21.5" rx="2" />
        <path d="M46 25h70v2.6H46zM56 27.6h2.4v7H56zM53.6 34.6h7.2v1.6h-7.2z" />
      </g>
      {/* Ciągnik: kabina z owiewką i oknem, rama z siodłem. */}
      <path
        opacity={ciagnik ? 0.72 : 0.3}
        fillRule="evenodd"
        d="M10.5 6.2 22.6 2.4Q25.6 1.6 25.6 4.4V25H44.4V29.4H3.6Q2 29.4 2 27.8V20.4L5.6 9.6Q6.7 7.2 10.5 6.2ZM8.6 11.4 5.8 19.2H16.4V11.4Z"
      />
      {KOLA.map(({ os, x }) =>
        zaznaczona(os) ? (
          <g key={x} fill="var(--os)">
            <circle cx={x} cy={Y} r={R + 1.9} fill="var(--os-tlo)" />
            <circle cx={x} cy={Y} r={R + 0.5} />
            <circle cx={x} cy={Y} r={1.7} fill="var(--os-tlo)" />
          </g>
        ) : (
          <g key={x}>
            <circle cx={x} cy={Y} r={R + 1.9} fill="var(--os-tlo)" />
            <circle cx={x} cy={Y} r={R - 0.8} fill="none" stroke="currentColor" strokeWidth={1.4} opacity={0.5} />
          </g>
        ),
      )}
    </svg>
  );
}
