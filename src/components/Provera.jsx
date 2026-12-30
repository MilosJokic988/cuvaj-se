import { useState } from 'react';
import { znaci } from '../podaci.js';
import { proceni } from '../procena.js';

export default function Provera() {
  const [oznaceni, setOznaceni] = useState([]);
  const savet = proceni(oznaceni);

  const promeni = (id) =>
    setOznaceni((stari) => (stari.includes(id) ? stari.filter((x) => x !== id) : [...stari, id]));

  return (
    <section className="band" id="provera">
      <div className="in">
        <h2>Шта ти се догодило?</h2>
        <p>
          Означи све што препознајеш. Иста мерила важе за свакога, па и за онога ко се представља као монах
          или свештеник. Одговори се не чувају и никоме не шаљу.
        </p>
        <div className="chk">
          <div>
            {znaci.map((z) => (
              <label key={z.id}>
                <input type="checkbox" checked={oznaceni.includes(z.id)} onChange={() => promeni(z.id)} />
                <span>{z.tekst}</span>
              </label>
            ))}
          </div>
          <div id="res" className={savet.klasa} aria-live="polite">
            <div>
              <h3>{savet.naslov}</h3>
              <p>{savet.tekst}</p>
              <button id="clr" type="button" onClick={() => setOznaceni([])}>
                Поништи
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
