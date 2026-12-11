// Nazwy osi bez danych modeli (bezpieczne do importu w komponentach klienta).
import type { Os } from "./typy";

export const OSIE: Os[] = ["prowadząca", "napędowa", "naczepa", "wszystkie"];

export const OS_NAZWA: Record<Os, string> = {
  prowadząca: "oś prowadząca",
  napędowa: "oś napędowa",
  naczepa: "naczepa",
  wszystkie: "wszystkie osie",
};

/** Po „na”: „opona na oś prowadzącą”, „na naczepę”. */
export const OS_NA: Record<Os, string> = {
  prowadząca: "oś prowadzącą",
  napędowa: "oś napędową",
  naczepa: "naczepę",
  wszystkie: "wszystkie osie",
};

/** „oś prowadzącą i naczepę”. */
export const osieNa = (osie: Os[]) => {
  const n = osie.map((o) => OS_NA[o]);
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} i ${n.at(-1)}` : n[0];
};

/** Kotwice pasów osi na stronie głównej (/#napedowa). */
export const OS_ID: Record<Os, string> = {
  prowadząca: "prowadzaca",
  napędowa: "napedowa",
  naczepa: "naczepa",
  wszystkie: "wszystkie-osie",
};

/** Krótka nazwa do nawigacji i kafli: „Prowadząca”, „Naczepa”. */
export const OS_KROTKO: Record<Os, string> = {
  prowadząca: "Prowadząca",
  napędowa: "Napędowa",
  naczepa: "Naczepa",
  wszystkie: "Wszystkie osie",
};
