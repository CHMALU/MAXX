/** Jak czytać oznaczenia w tabelach. Definicje ogólne (norma i etykieta UE), bez twierdzeń o produkcie. */
export function Legenda() {
  return (
    <section aria-labelledby="legenda" className="scroll-mt-8 text-maly">
      <h2 id="legenda" className="text-wiekszy font-bold">
        Jak czytać oznaczenia
      </h2>
      <dl className="mt-4 gap-x-12 border-t border-linia pt-5 md:columns-2 [&>div]:mb-4 [&>div]:break-inside-avoid">
        <div>
          <dt className="font-bold">315/80 R22.5</dt>
          <dd className="text-cichy">
            Szerokość opony 315&nbsp;mm, wysokość profilu 80&nbsp;% szerokości, budowa radialna (R), obręcz
            22,5&nbsp;cala.
          </dd>
        </div>
        <div>
          <dt className="font-bold">156/150L (154/150M)</dt>
          <dd className="text-cichy">
            Indeks nośności dla koła pojedynczego i&nbsp;bliźniaczego oraz symbol prędkości:
            156&nbsp;=&nbsp;4000&nbsp;kg, 150&nbsp;=&nbsp;3350&nbsp;kg, L&nbsp;=&nbsp;do 120&nbsp;km/h. W&nbsp;nawiasie
            drugi dopuszczalny zestaw (M&nbsp;=&nbsp;do 130&nbsp;km/h).
          </dd>
        </div>
        <div>
          <dt className="font-bold">Opór toczenia, przyczepność na mokrym, hałas</dt>
          <dd className="text-cichy">
            Wartości z&nbsp;etykiety UE: klasy od A (najlepsza) do E, hałas zewnętrzny w&nbsp;decybelach i&nbsp;jego
            klasa (A–C). Kreska oznacza, że prospekt nie podaje wartości.
          </dd>
        </div>
        <div>
          <dt className="font-bold">M+S i&nbsp;3PMSF</dt>
          <dd className="text-cichy">
            M+S: opona do błota i&nbsp;śniegu. 3PMSF (płatek śniegu na tle góry): opona przeszła test przyczepności na
            śniegu.
          </dd>
        </div>
        <div>
          <dt className="font-bold">Masa</dt>
          <dd className="text-cichy">
            Masa opony w&nbsp;kilogramach według danych importera z&nbsp;2023&nbsp;r. Prospekt producenta jej nie
            podaje.
          </dd>
        </div>
      </dl>
    </section>
  );
}
