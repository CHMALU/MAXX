// Test zachowania strony: filtr osi (:target), aria-current, pas kadrów (pauza, poza ekranem, reduced motion), film w dialogu.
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
const widoczne = () => s.$$eval("#biezniki li[data-osie]", (l) => l.filter((x) => x.offsetParent !== null).length);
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
ok(!bledy.length, `konsola: ${bledy.join(" | ") || "czysto"}`);
await przegl.close();
console.log(wynik.join("\n"));
