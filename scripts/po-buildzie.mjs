// Kontrola out/ po `next build`: .htaccess na miejscu, każdy wewnętrzny link i zasób istnieje,
// każda strona ma <title>, opis, canonical i jeden <h1>. SEO wersji językowych: <html lang> zgodny z adresem,
// canonical na siebie, hreflang pl/en/de + x-default z pełnymi adresami i zwrotnie, og:locale i og:image (plik
// istnieje), JSON-LD poprawny (lista typów). Kod wyjścia 1 przy błędzie.
import fs from "node:fs";
import path from "node:path";

const OUT = "out";
const bledy = [];
if (!fs.existsSync(path.join(OUT, ".htaccess"))) fs.copyFileSync("public/.htaccess", path.join(OUT, ".htaccess"));

const html = [];
(function chodz(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) chodz(p);
    else if (e.name.endsWith(".html")) html.push(p);
  }
})(OUT);

const istnieje = (u) => {
  const czysty = decodeURIComponent(u.split(/[?#]/)[0]);
  if (czysty === "/") return fs.existsSync(path.join(OUT, "index.html"));
  const p = path.join(OUT, czysty);
  return (fs.existsSync(p) && fs.statSync(p).isFile()) || fs.existsSync(p + ".html");
};

const BAZA = "https://maxxopony.pl";
const LOCALE = { pl: "pl_PL", en: "en_GB", de: "de_DE" };
const plikAdresu = (u) => {
  const p = u.slice(BAZA.length) || "/";
  return path.join(OUT, p === "/" ? "index.html" : `${p}.html`);
};
const atr = (tag, nazwa) => (tag.match(new RegExp(`\\s${nazwa}="([^"]*)"`, "i")) || [])[1];
const alternatywy = (t) =>
  Object.fromEntries(
    [...t.matchAll(/<link rel="alternate"[^>]*>/g)]
      .map((m) => [atr(m[0], "hreflang"), atr(m[0], "href")])
      .filter(([l]) => l),
  );
const typy = {};
/** Strony poradnika (tylko pl, bez hreflang). */
const poradnik = [];
let seo = 0;

let linki = 0;
let naglowki = 0;
for (const plik of html) {
  const t = fs.readFileSync(plik, "utf8");
  const strona =
    "/" +
    path
      .relative(OUT, plik)
      .replace(/\.html$/, "")
      .replace(/^index$/, "");
  for (const m of t.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    linki++;
    if (!istnieje(m[1])) bledy.push(`${strona}: brak celu ${m[1]}`);
  }
  for (const m of t.matchAll(/\ssrcSet="([^"]+)"/gi))
    for (const kand of m[1].split(",")) {
      const u = kand.trim().split(/\s+/)[0];
      if (u.startsWith("/")) {
        linki++;
        if (!istnieje(u)) bledy.push(`${strona}: brak ${u}`);
      }
    }
  // Nagłówki: słowa z sąsiednich elementów nie mogą się skleić w tekście strony (np. „WellPlusopony” w h1, które
  // wyszukiwarka i czytnik ekranu czytają jako jedno słowo). Litera, same znaczniki bez <br> i znowu litera =
  // sklejenie; <wbr> jest celowo w środku słowa.
  for (const m of t.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g)) {
    naglowki++;
    const s = m[2].match(/[\p{L}\p{N}](?:<(?!br\b|wbr\b)[^>]*>)+[\p{L}\p{N}]/u);
    if (s)
      bledy.push(
        `${strona}: sklejone słowa w <${m[1]}>: „${m[2].replace(/<br\b[^>]*>/g, " ").replace(/<[^>]*>/g, "")}”`,
      );
  }
  if (plik.endsWith("404.html") || plik.includes("_not-found")) continue;
  if (!/<title>[^<]{10,}<\/title>/.test(t)) bledy.push(`${strona}: brak <title>`);
  if (!/<meta name="description" content="[^"]{50,}"/.test(t)) bledy.push(`${strona}: brak/krótki opis`);
  if (!/<link rel="canonical"/.test(t)) bledy.push(`${strona}: brak canonical`);
  const h1 = (t.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) bledy.push(`${strona}: ${h1} × <h1>`);

  // SEO wersji językowych
  const j = strona.match(/^\/(en|de)(\/|$)/)?.[1] ?? "pl";
  const ja = BAZA + (strona === "/" ? "" : strona);
  const lang = t.match(/<html lang="([^"]+)"/)?.[1];
  if (lang !== j) bledy.push(`${strona}: <html lang="${lang}">, oczekiwano ${j}`);
  const can = t.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (can !== ja) bledy.push(`${strona}: canonical ${can}, oczekiwano ${ja}`);
  const alt = alternatywy(t);
  // Poradnik jest tylko po polsku: bez hreflang (nie ma wersji, na które mógłby wskazywać), Article z polami.
  if (/^\/poradnik(\/|$)/.test(strona)) {
    poradnik.push(ja);
    if (Object.keys(alt).length) bledy.push(`${strona}: hreflang na stronie tylko po polsku`);
    if (/og:locale:alternate/.test(t)) bledy.push(`${strona}: og:locale:alternate na stronie tylko po polsku`);
    if (strona !== "/poradnik" && !/"@type":"Article"/.test(t)) bledy.push(`${strona}: brak JSON-LD Article`);
  } else
    for (const k of ["pl", "en", "de", "x-default"])
      if (!alt[k]?.startsWith(`${BAZA}`)) bledy.push(`${strona}: brak hreflang ${k} z pełnym adresem`);
  if (!poradnik.includes(ja) && alt[j] !== ja)
    bledy.push(`${strona}: hreflang ${j} nie wskazuje na siebie (${alt[j]})`);
  if (alt["x-default"] !== alt.en) bledy.push(`${strona}: x-default ≠ en`);
  for (const k of ["pl", "en", "de"]) {
    if (!alt[k]) continue;
    const cel = plikAdresu(alt[k]);
    if (!fs.existsSync(cel)) bledy.push(`${strona}: hreflang ${k} → brak strony ${alt[k]}`);
    else if (alternatywy(fs.readFileSync(cel, "utf8"))[j] !== ja)
      bledy.push(`${strona}: brak zwrotnego hreflang z ${alt[k]}`);
  }
  const og = (w) => t.match(new RegExp(`<meta property="og:${w}" content="([^"]*)"`))?.[1];
  if (og("locale") !== LOCALE[j]) bledy.push(`${strona}: og:locale ${og("locale")}`);
  if (og("url") !== ja) bledy.push(`${strona}: og:url ${og("url")}`);
  for (const w of ["title", "description", "site_name", "type"]) if (!og(w)) bledy.push(`${strona}: brak og:${w}`);
  const obraz = og("image");
  if (!obraz?.startsWith(BAZA) || !fs.existsSync(path.join(OUT, obraz.slice(BAZA.length))))
    bledy.push(`${strona}: og:image ${obraz} (brak pliku)`);
  for (const m of t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const d = JSON.parse(m[1]);
      for (const w of d["@graph"] ?? [d]) {
        typy[w["@type"]] = (typy[w["@type"]] ?? 0) + 1;
        if (w["@type"] === "Article") {
          for (const p of ["headline", "description", "url", "author", "publisher", "inLanguage"])
            if (!w[p]) bledy.push(`${strona}: Article bez ${p}`);
          if (w.url !== ja) bledy.push(`${strona}: Article.url ≠ canonical`);
        }
      }
    } catch (e) {
      bledy.push(`${strona}: JSON-LD nie parsuje się (${e.message})`);
    }
  }
  seo++;
}
console.log(`po-buildzie: ${html.length} stron, ${linki} linków i zasobów sprawdzonych`);
console.log(`nagłówki: ${naglowki} sprawdzonych pod kątem sklejonych słów`);
// Sitemap: strony z wersjami mają po 4 xhtml:link, poradnik żadnego; zbiór adresów = strony z canonical.
const mapa = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const wpisy = [...mapa.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
for (const w of wpisy) {
  const loc = w.match(/<loc>([^<]+)/)[1];
  const ile = (w.match(/<xhtml:link /g) ?? []).length;
  if (ile !== (poradnik.includes(loc) ? 0 : 4)) bledy.push(`sitemap: ${ile} xhtml:link przy ${loc}`);
}
if (wpisy.length !== seo) bledy.push(`sitemap: ${wpisy.length} wpisów, stron z SEO ${seo}`);
console.log(
  `SEO: ${seo} stron (lang, canonical, hreflang zwrotnie, og), w tym ${poradnik.length} poradnika (tylko pl); sitemap ${wpisy.length} wpisów; JSON-LD: ${JSON.stringify(typy)}`,
);
if (bledy.length) {
  console.error(bledy.join("\n"));
  process.exit(1);
}
