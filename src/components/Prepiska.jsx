import { Fragment, useState } from 'react';
import { prepiska } from '../podaci.js';

function Objasnjenje({ korak, className }) {
  return (
    <div className={`ex ${className}`} aria-live="polite">
      <h3>{korak.trik}</h3>
      <p>{korak.objasnjenje}</p>
    </div>
  );
}

export default function Prepiska() {
  const [izabrano, setIzabrano] = useState(0);

  return (
    <section className="band pre" id="prepiska">
      <div className="in">
        <h2>Замка се затвара корак по корак</h2>
        <p>Измишљена преписка, састављена по честом обрасцу. Додирни поруку да видиш шта се иза ње крије.</p>
        <div className="g">
          <div id="ch">
            {prepiska.map((korak, i) => (
              <Fragment key={korak.trik}>
                <button type="button" aria-pressed={i === izabrano} onClick={() => setIzabrano(i)}>
                  {korak.poruka}
                </button>
                {i === izabrano && <Objasnjenje korak={korak} className="telefon" />}
                {korak.odgovor && <i>{korak.odgovor}</i>}
              </Fragment>
            ))}
          </div>
          <Objasnjenje korak={prepiska[izabrano]} className="racunar" />
        </div>
      </div>
    </section>
  );
}
