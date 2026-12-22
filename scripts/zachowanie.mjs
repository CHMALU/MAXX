// Test zachowania strony: filtr osi (:target), aria-current, równe karty, pas kadrów (pauza, poza ekranem, reduced motion), film
// w dialogu, film w tle pierwszego ekranu (wariant 720/360, pauza, poza ekranem, reduced motion, Save-Data), wybór rozmiaru w pierwszym ekranie → /opony z filtrem (mysz, klawiatura, dotyk). Wersje en i de: wybór
// rozmiaru (/en → /en/tyres?size=…, /de → /de/reifen?groesse=…), filtr osi na głównej (/en#drive-axle, /de#antriebsachse), filtry listy
// w adresie (/de/reifen?achse=…&felge=…), polski filtr osi w adresie, przełącznik języka (odpowiednik strony).
//   node scripts/zachowanie.mjs [adres=http://localhost:8113]   (przez ciezkie.slice, jedna przeglądarka naraz)
import { chromium } from "playwright";
const B = process.argv[2] || "http://localhost:8113";
const przegl = await chromium.launch({ executablePath: `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome` }).catch(() => chromium.launch());
const wynik = [];
const ok = (w, opis) => wynik.push(`${w ? "ok  " : "BŁĄD"} ${opis}`);
const ctx = await przegl.newContext({ viewport: { width: 1440, height: 900 } });
const s = await ctx.newPage();
const bledy = [];
s.on("pageerror", (e) => bledy.push(e.message));
s.on("console", (m) => m.type() === "error" && bledy.push(m.text()));
const widoczne = () => s.$$eval("[data-przeglad-osi] li[data-osie]", (l) => l.filter((x) => x.offsetParent !== null).length);
await s.goto(B + "/#napedowa", { waitUntil: "networkidle" });
ok((await widoczne()) === 7, `/#napedowa: ${await widoczne()} kart (7)`);
ok((await s.getAttribute('[data-filtr="napedowa"]', "aria-current")) === "true", "aria-current na Napędowa");
await s.click('#biezniki [data-filtr="naczepa"]');
await s.waitForTimeout(300);
ok((await widoczne()) === 9, `klik Naczepa: ${await widoczne()} kart (9)`);
ok((await s.textContent("#biezniki [aria-live]")).includes("9"), `komunikat: ${await s.textContent("#biezniki [aria-live]")}`);
await s.click('#biezniki [data-filtr="biezniki"]');
await s.waitForTimeout(300);
ok((await widoczne()) === 20, `Wszystkie: ${await widoczne()} kart (20)`);
// karty bieżników: ta sama wysokość, bieżnik w tym samym miejscu i tej samej wielkości (telefon i desktop)
const karty = () =>
  s.$$eval("#biezniki li[data-osie] > a", (as) =>
    as.map((a) => {
      const k = a.getBoundingClientRect(), i = a.querySelector("img").getBoundingClientRect(), t = a.firstElementChild;
      return [Math.round(k.height), Math.round(k.bottom - i.top), Math.round(i.width), t.scrollHeight <= parseFloat(getComputedStyle(t).minHeight) + 0.5];
    }),
  );
for (const szer of [390, 1440]) {
  await s.setViewportSize({ width: szer, height: 900 });
  await s.waitForTimeout(300);
  const k = await karty();
  const rozne = (n) => new Set(k.map((x) => x[n])).size;
  ok(rozne(0) === 1 && rozne(1) === 1 && rozne(2) === 1 && k.every((x) => x[3]), `karty ${szer} px: wysokość ${k[0][0]}, bieżnik ${k[0][1]} px od dołu, ${k[0][2]} px szer. (różnych: ${rozne(0)}/${rozne(1)}/${rozne(2)})`);
}
await s.setViewportSize({ width: 1440, height: 900 });
// klawiatura: Tab do pigułki i Enter
await s.focus('#biezniki [data-filtr="prowadzaca"]');
await s.keyboard.press("Enter");
await s.waitForTimeout(300);
ok((await widoczne()) === 7, `Enter na Prowadząca: ${await widoczne()} kart (7)`);
// pas
const stan = () => s.$eval(".pas-tor", (e) => getComputedStyle(e).animationPlayState);
await s.goto(B + "/", { waitUntil: "networkidle" });
await s.evaluate(() => document.querySelector(".pas").scrollIntoView({ block: "center" }));
await s.mouse.move(5, 5);
// IntersectionObserver zgłasza wejście na ekran asynchronicznie; przy obciążonym CPU trwa to dłużej niż 400 ms.
await s.waitForFunction(() => getComputedStyle(document.querySelector(".pas-tor")).animationPlayState === "running", null, { timeout: 5000 }).catch(() => {});
ok((await stan()) === "running", `pas na ekranie: ${await stan()}`);
await s.evaluate(() => window.scrollTo(0, 0));
await s.waitForTimeout(400);
ok((await stan()) === "paused", `pas poza ekranem: ${await stan()}`);
await s.evaluate(() => document.querySelector(".pas").scrollIntoView({ block: "center" }));
await s.waitForTimeout(400);
await s.click(".pas-przycisk");
await s.mouse.move(5, 5);
await s.waitForTimeout(300);
ok((await stan()) === "paused" && (await s.textContent(".pas-przycisk")).includes("Wznów"), `przycisk Zatrzymaj: ${await stan()}`);
// film
await s.click('a[href="/film/maxx-fabryka.mp4"]');
await s.waitForTimeout(800);
ok(await s.$eval("dialog", (d) => d.open), "dialog otwarty");
const v = await s.$eval("dialog video", (v) => ({ src: v.currentSrc, poster: v.poster, w: v.videoWidth }));
ok(v.src.endsWith("/film/maxx-fabryka.mp4"), `wideo: ${JSON.stringify(v)}`);
await s.keyboard.press("Escape");
await s.waitForTimeout(300);
ok(!(await s.$eval("dialog", (d) => d.open)) && !(await s.$("dialog video")), "Esc zamyka i usuwa wideo");
// reduced motion
const ctx2 = await przegl.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
const s2 = await ctx2.newPage();
await s2.goto(B + "/", { waitUntil: "networkidle" });
const rm = await s2.evaluate(() => ({
  anim: getComputedStyle(document.querySelector(".pas-tor")).animationName,
  ox: getComputedStyle(document.querySelector(".pas")).overflowX,
  kopia: getComputedStyle(document.querySelector(".pas-kopia")).display,
  przycisk: document.querySelector(".pas-przycisk") ? getComputedStyle(document.querySelector(".pas-przycisk")).display : "brak",
  scrollW: document.documentElement.scrollWidth,
}));
ok(rm.anim === "none" && rm.ox === "auto" && rm.kopia === "none" && rm.przycisk === "none" && rm.scrollW === 390, `reduced motion: ${JSON.stringify(rm)}`);
// Lato: cyfry równej szerokości (kierunek v2: liczby w tabelach bez skakania kolumn)
const cyfry = await s.evaluate(async () => {
  await document.fonts.ready;
  const c = document.createElement("canvas").getContext("2d");
  const f = getComputedStyle(document.body).fontFamily;
  return [400, 700, 900].map((w) => {
    c.font = `${w} 20px ${f}`;
    return new Set(["0000000000", "1111111111", "4444444444", "8888888888"].map((t) => c.measureText(t).width.toFixed(2))).size;
  });
});
ok(cyfry.every((n) => n === 1), `cyfry Lato równej szerokości (400/700/900): ${cyfry.join("/")} szerokości`);
// Wybór rozmiaru w pierwszym ekranie → /opony z filtrem rozmiaru: myszą (desktop), klawiaturą i dotykiem (telefon).
// click()/tap() Playwrighta sprawdza, czy nic nie zasłania przycisku (tak wykryto poświatę opony nad formularzem).
const klik = (str, sel, opis, dotyk = false) =>
  (dotyk ? str.tap(sel, { timeout: 5000 }) : str.click(sel, { timeout: 5000 })).then(
    () => true,
    (e) => (ok(false, `${opis}: ${e.message.split("\n")[0]}`), false),
  );
const POKAZ = 'form[action="/opony"] button[type="submit"]';
const ROZMIAR = "315-80r22-5"; // slug rozmiaru 315/80R22.5 (jak w danych)
const poWyborze = async (str, opis) => {
  await str.waitForURL(/\/opony/, { timeout: 10000 }).catch(() => {});
  await str.waitForLoadState("networkidle");
  const w = await str.$$eval("[data-wiersz]", (r) => r.filter((x) => x.offsetParent !== null).map((x) => x.dataset.rozmiar));
  const pole = await str.$eval('[aria-labelledby="filtr-rozmiar"]', (e) => e.value).catch(() => "?");
  const adres = new URL(str.url());
  ok(
    adres.pathname.startsWith("/opony") && adres.searchParams.get("rozmiar") === ROZMIAR && w.length > 0 && w.every((x) => x === ROZMIAR) && pole === ROZMIAR,
    `wybór rozmiaru (${opis}): ${adres.pathname}${adres.search}, ${w.length} wierszy ${[...new Set(w)].join(",")}, pole „${pole}”`,
  );
};
await s.setViewportSize({ width: 1440, height: 900 });
await s.goto(B + "/", { waitUntil: "networkidle" });
if (await klik(s, "#rozmiar", "klik w pole rozmiaru")) await s.keyboard.press("Escape");
await s.selectOption("#rozmiar", ROZMIAR);
await s.waitForTimeout(200);
ok(/^Pokaż \d+ bieżnik/.test((await s.textContent(POKAZ)).replace(/\u00a0/g, " ").trim()), `przycisk po wyborze: „${(await s.textContent(POKAZ)).trim()}”`);
if (await klik(s, POKAZ, "klik „Pokaż”")) await poWyborze(s, "mysz, desktop");
await s.goto(B + "/", { waitUntil: "networkidle" });
await s.focus("#rozmiar");
await s.selectOption("#rozmiar", ROZMIAR); // zamknięte pole: strzałki zmieniają wartość, tu ustawiamy ją wprost
await s.keyboard.press("Tab");
ok(await s.$eval(POKAZ, (b) => b === document.activeElement), "Tab z pola przechodzi na „Pokaż”");
await s.keyboard.press("Enter");
await poWyborze(s, "klawiatura");
await s.goto(B + "/", { waitUntil: "networkidle" });
if (await klik(s, POKAZ, "klik „Pokaż” bez wyboru")) {
  await s.waitForTimeout(400);
  ok(new URL(s.url()).pathname === "/", "„Pokaż” bez wybranego rozmiaru zostaje na stronie (pole wymagane)");
}
const tel = await przegl.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const st = await tel.newPage();
st.on("pageerror", (e) => bledy.push(e.message));
await st.goto(B + "/", { waitUntil: "networkidle" });
await st.selectOption("#rozmiar", ROZMIAR);
if (await klik(st, POKAZ, "dotyk „Pokaż”", true)) await poWyborze(st, "dotyk, telefon");
await tel.close();

// ── Wersje en i de ──
// Wybór rozmiaru: formularz GET do listy w języku strony, parametr przetłumaczony, filtr działa po wejściu.
const poWyborzeJ = async (str, lista, par, opis) => {
  await str.waitForURL(new RegExp(lista), { timeout: 10000 }).catch(() => {});
  await str.waitForLoadState("networkidle");
  const w = await str.$$eval("[data-wiersz]", (r) => r.filter((x) => x.offsetParent !== null).map((x) => x.dataset.rozmiar));
  const pole = await str.$eval('[aria-labelledby="filtr-rozmiar"]', (e) => e.value).catch(() => "?");
  const adres = new URL(str.url());
  const lang = await str.getAttribute("html", "lang");
  ok(
    adres.pathname === lista && adres.searchParams.get(par) === ROZMIAR && w.length > 0 && w.every((x) => x === ROZMIAR) && pole === ROZMIAR,
    `wybór rozmiaru (${opis}): ${adres.pathname}${adres.search}, lang=${lang}, ${w.length} wierszy ${[...new Set(w)].join(",")}, pole „${pole}”`,
  );
};
await s.setViewportSize({ width: 1440, height: 900 });
await s.goto(B + "/en", { waitUntil: "networkidle" });
await s.selectOption("#rozmiar", ROZMIAR);
if (await klik(s, 'form[action="/en/tyres"] button[type="submit"]', "klik „Show” (en)")) await poWyborzeJ(s, "/en/tyres", "size", "en, mysz");
const tel2 = await przegl.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "de-DE" });
const sd = await tel2.newPage();
sd.on("pageerror", (e) => bledy.push(e.message));
await sd.goto(B + "/de", { waitUntil: "networkidle" });
await sd.selectOption("#rozmiar", ROZMIAR);
if (await klik(sd, 'form[action="/de/reifen"] button[type="submit"]', "dotyk „Anzeigen” (de)", true))
  await poWyborzeJ(sd, "/de/reifen", "groesse", "de, dotyk, telefon");
await tel2.close();

// Filtr osi na głównej en: kotwica przetłumaczona, klucze filtra te same.
await s.goto(B + "/en#drive-axle", { waitUntil: "networkidle" });
ok((await widoczne()) === 7, `/en#drive-axle: ${await widoczne()} kart (7)`);
ok((await s.getAttribute('[data-filtr="napedowa"]', "aria-current")) === "true", "aria-current na Drive axle (en)");
await s.click('[data-przeglad-osi] [data-filtr="naczepa"]');
await s.waitForTimeout(300);
ok(new URL(s.url()).hash === "#trailer" && (await widoczne()) === 9, `klik Trailer (en): ${new URL(s.url()).hash}, ${await widoczne()} kart (9)`);
// de: kotwica i pigułka z terminem branżowym (Antriebsachse, nie Hinterachse z prospektu).
await s.goto(B + "/de#antriebsachse", { waitUntil: "networkidle" });
ok(
  (await widoczne()) === 7 && (await s.getAttribute('[data-filtr="napedowa"]', "aria-current")) === "true" && (await s.textContent('[data-filtr="napedowa"]')).includes("Antriebs"),
  `/de#antriebsachse: ${await widoczne()} kart (7), aria-current na „${(await s.textContent('[data-filtr="napedowa"]')).replace(/­/g, "")}”`,
);

// Lista de: filtr osi i obręczy przyciskami → adres; potem wejście z adresu (filtr wstępny i stan przycisków).
const widoczneWiersze = (str) =>
  str.$$eval("[data-wiersz]", (r) => r.filter((x) => x.offsetParent !== null).map((x) => x.dataset.osie));
await s.goto(B + "/de/reifen", { waitUntil: "networkidle" });
await s.getByRole("button", { name: "Antriebsachse" }).click();
await s.getByRole("button", { name: "22,5″" }).click();
await s.waitForTimeout(300);
let adr = new URL(s.url());
let wiersze = await widoczneWiersze(s);
ok(
  adr.searchParams.get("achse") === "antriebsachse" && adr.searchParams.get("felge") === "22.5" && wiersze.length > 0 && wiersze.every((o) => o.includes("napędowa")),
  `de: filtr Antriebsachse + 22,5″ → ${adr.search}, ${wiersze.length} wierszy`,
);
const wejscie = await przegl.newContext({ viewport: { width: 1440, height: 900 }, locale: "de-DE" });
const sw = await wejscie.newPage();
sw.on("pageerror", (e) => bledy.push(e.message));
await sw.goto(B + "/de/reifen?achse=trailer&felge=19.5", { waitUntil: "domcontentloaded" });
const przedHydracja = await widoczneWiersze(sw);
await sw.waitForLoadState("networkidle");
wiersze = await widoczneWiersze(sw);
const wcisniete = await sw.$$eval("[aria-pressed=true]", (b) => b.map((x) => x.textContent.trim()));
ok(
  wiersze.length > 0 && wiersze.every((o) => o.includes("naczepa")) && przedHydracja.length === wiersze.length && wcisniete.includes("Trailer") && wcisniete.includes("19,5″"),
  `de: wejście z adresu ?achse=trailer&felge=19.5: ${wiersze.length} wierszy (przed hydratacją ${przedHydracja.length}), wciśnięte: ${wcisniete.join(", ")}`,
);
// pl: filtr osi i obręczy w adresie jak przed wersjami językowymi
await sw.goto(B + "/opony?os=napędowa&obrecz=22.5", { waitUntil: "networkidle" });
wiersze = await widoczneWiersze(sw);
ok(wiersze.length > 0 && wiersze.every((o) => o.includes("napędowa")), `pl: /opony?os=napędowa&obrecz=22.5: ${wiersze.length} wierszy`);
// Przełącznik języka: odpowiednik strony, lang dokumentu, aria-current.
await sw.goto(B + "/opony/mt3420", { waitUntil: "networkidle" });
await sw.click('a[hreflang="en"][lang="en"]');
await sw.waitForLoadState("networkidle");
ok(
  new URL(sw.url()).pathname === "/en/tyres/mt3420" && (await sw.getAttribute("html", "lang")) === "en" && (await sw.getAttribute('a[hreflang="en"][lang="en"]', "aria-current")) === "true",
  `przełącznik PL → EN na stronie modelu: ${new URL(sw.url()).pathname}, lang=${await sw.getAttribute("html", "lang")}`,
);
await sw.click('a[hreflang="de"][lang="de"]');
await sw.waitForLoadState("networkidle");
ok(new URL(sw.url()).pathname === "/de/reifen/mt3420" && (await sw.getAttribute("html", "lang")) === "de", `przełącznik EN → DE: ${new URL(sw.url()).pathname}`);
await wejscie.close();
// Film w tle pierwszego ekranu (FilmHero): rusza po załadowaniu, wariant według szerokości, pauza przyciskiem
// i poza ekranem; przy reduced motion i Save-Data go nie ma (zostaje zdjęcie).
const filmHero = (str) =>
  str.evaluate(() => {
    const v = document.querySelector("section[aria-labelledby=tytul] video");
    return v && { src: v.currentSrc.split("/").pop(), gra: !v.paused, t: v.currentTime, op: getComputedStyle(v).opacity };
  });
const czekajNaFilm = (str) =>
  str
    .waitForFunction(() => {
      const v = document.querySelector("section[aria-labelledby=tytul] video");
      return v && !v.paused && v.currentTime > 0.5 && getComputedStyle(v).opacity === "1";
    }, null, { timeout: 10000 })
    .catch(() => {});
for (const [szer, wys, plik] of [[1440, 900, "hero-hala-720.webm"], [390, 844, "hero-hala-360.webm"]]) {
  const c = await przegl.newContext({ viewport: { width: szer, height: wys } });
  const f = await c.newPage();
  f.on("pageerror", (e) => bledy.push(e.message));
  await f.goto(B + "/", { waitUntil: "networkidle" });
  await czekajNaFilm(f);
  const a = await filmHero(f);
  ok(a?.src === plik && a.gra && a.op === "1", `film w tle ${szer} px: ${JSON.stringify(a)}`);
  ok(!!(await f.$('section[aria-labelledby=tytul] img[src*="hero-hala"]')), `film w tle ${szer} px: zdjęcie hali pod filmem (LCP)`);
  if (szer === 1440) {
    await f.click('button[aria-label="Zatrzymaj film w tle"]');
    await f.waitForTimeout(300);
    const z = await filmHero(f);
    ok(!z.gra && !!(await f.$('button[aria-label="Wznów film w tle"]')), `film w tle: przycisk Zatrzymaj (${JSON.stringify(z)})`);
    await f.click('button[aria-label="Wznów film w tle"]');
    await f.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await f.waitForFunction(() => document.querySelector("section[aria-labelledby=tytul] video").paused, null, { timeout: 5000 }).catch(() => {});
    ok(!(await filmHero(f)).gra, "film w tle poza ekranem stoi");
    await f.evaluate(() => window.scrollTo(0, 0));
    await f.waitForFunction(() => !document.querySelector("section[aria-labelledby=tytul] video").paused, null, { timeout: 5000 }).catch(() => {});
    ok((await filmHero(f)).gra, "film w tle po powrocie na ekran gra");
  }
  await c.close();
}
for (const [opis, opcje, skrypt] of [
  ["reduced motion", { reducedMotion: "reduce" }, null],
  ["Save-Data", {}, () => Object.defineProperty(navigator, "connection", { value: { saveData: true } })],
]) {
  const c = await przegl.newContext({ viewport: { width: 1440, height: 900 }, ...opcje });
  if (skrypt) await c.addInitScript(skrypt);
  const f = await c.newPage();
  await f.goto(B + "/", { waitUntil: "networkidle" });
  await f.waitForTimeout(1500);
  ok((await filmHero(f)) === null && !(await f.$('button[aria-label="Zatrzymaj film w tle"]')), `film w tle przy ${opis}: brak (zostaje zdjęcie)`);
  await c.close();
}
// Opona pierwszego ekranu: krąg światła idzie za kursorem; przy reduced motion nie ma smugi ani wjazdu.
for (const [opis, opcje] of [["ruch włączony", {}], ["reduced motion", { reducedMotion: "reduce" }]]) {
  const c = await przegl.newContext({ viewport: { width: 1440, height: 900 }, ...opcje });
  const f = await c.newPage();
  await f.goto(B + "/", { waitUntil: "networkidle" });
  await f.mouse.move(1100, 450);
  await f.mouse.move(1150, 500, { steps: 4 });
  await f.waitForTimeout(500);
  const o = await f.evaluate(() => ({
    swiatlo: !!document.querySelector(".opona-swiatlo"),
    animacje: document.getAnimations().filter((a) => /^opona-/.test(a.animationName ?? "")).length,
    smuga: (() => { const e = document.querySelector(".opona-smuga"); return e ? getComputedStyle(e).animationName : "brak"; })(),
  }));
  ok(opcje.reducedMotion ? o.animacje === 0 && (o.smuga === "none" || o.smuga === "brak") : o.swiatlo && o.smuga !== "none", `opona hero, ${opis}: ${JSON.stringify(o)}`);
  await c.close();
}
ok(!bledy.length, `konsola: ${bledy.join(" | ") || "czysto"}`);
await przegl.close();
console.log(wynik.join("\n"));
