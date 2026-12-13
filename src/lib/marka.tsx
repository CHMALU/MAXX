// Złożenia z marką („MÄXX-Reifen”, „MÄXX-LKW-Reifen”, „MÄXX-Herstellerprospekt”) bez łamania po łączniku: samo
// „MÄXX-” na końcu linii wygląda na urwane. Lato z Google Fonts nie ma łącznika niełamiącego (U+2011; przeglądarka
// wzięłaby go z innego kroju), a znak łączący (U+2060) zostaje w kopiowanym i wyszukiwanym tekście, więc złożenie
// idzie w <span class="whitespace-nowrap">. Tylko do następnego łącznika: „MÄXX-LKW-Reifen” może się złamać po „LKW-”
// (h1 głównej na 320 px). Teksty bez „MÄXX-” wracają bez zmian (string).
import { Fragment, type ReactNode } from "react";

const ZLOZENIE = /(MÄXX-[\p{L}\d]+)/u;

export function bezLamaniaMarki(tekst: string): ReactNode {
  const czesci = tekst.split(ZLOZENIE);
  if (czesci.length === 1) return tekst;
  return czesci.map((c, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {c}
      </span>
    ) : (
      <Fragment key={i}>{c}</Fragment>
    ),
  );
}
