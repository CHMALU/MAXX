import type { Os } from "@/dane/typy";

/**
 * Piktogramy osi w stylu ikon ze starej strony (TRAILER_*.png z gałęzi legacy): ciągnik zwrócony w lewo
 * i naczepa. Koła osi, o którą chodzi, są pełne, pozostałe puste (jak „BLIND” w starych ikonach).
 * Kolor z currentColor, więc działa na ciemnej pigułce i na jasnej (wybranej).
 */
const CIAGNIK =
  "M5 2H14.5Q16 2 16 3.5V12H40.5Q42 12 42 13.5V17Q42 18 41 18H3Q2 18 2 17V5Q2 2 5 2ZM4.5 4.5V10H12.5V4.5Z";

function Kolo({ x, pelne, r = 4.25 }: { x: number; pelne: boolean; r?: number }) {
  return pelne ? (
    <circle cx={x} cy={28 - r - 0.25} r={r} />
  ) : (
    <circle cx={x} cy={28 - r - 0.25} r={r - 0.75} fill="none" stroke="currentColor" strokeWidth={1.5} />
  );
}

export function PiktogramOsi({ os, className }: { os: Os; className?: string }) {
  return (
    <svg viewBox="0 0 44 28" aria-hidden="true" focusable="false" fill="currentColor" className={className}>
      {(os === "prowadząca" || os === "napędowa") && (
        <>
          <path d={CIAGNIK} fillRule="evenodd" />
          <Kolo x={9} pelne={os === "prowadząca"} />
          <Kolo x={33} pelne={os === "napędowa"} />
        </>
      )}
      {os === "naczepa" && (
        <>
          <rect x="2" y="2" width="40" height="14" rx="1.5" />
          <rect x="24" y="16" width="18" height="2" />
          <rect x="9" y="16" width="2" height="7" />
          <rect x="7" y="22" width="6" height="1.5" rx="0.75" />
          <Kolo x={28.5} pelne />
          <Kolo x={37.5} pelne />
        </>
      )}
      {os === "wszystkie" && (
        <>
          <path d="M3.5 6H9V19H2V7.5Q2 6 3.5 6ZM3.5 8V11.5H7.5V8Z" fillRule="evenodd" />
          <rect x="9" y="15" width="3" height="4" />
          <rect x="12" y="2" width="30" height="14" rx="1.5" />
          <rect x="28" y="16" width="14" height="3" />
          <Kolo x={5.5} pelne r={3.5} />
          <Kolo x={15} pelne r={3.5} />
          <Kolo x={31} pelne r={3.5} />
          <Kolo x={38.5} pelne r={3.5} />
        </>
      )}
    </svg>
  );
}
