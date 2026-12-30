import { znaci } from './podaci.js';

// Од означених знакова прави савет.
export function proceni(oznaceni) {
  const izabrani = znaci.filter((z) => oznaceni.includes(z.id));
  const najtezi = Math.max(0, ...izabrani.map((z) => z.tezina));
  const zbir = izabrani.reduce((s, z) => s + z.tezina, 0);

  if (najtezi === 3) {
    return {
      klasa: 's2',
      naslov: 'Зови 192',
      tekst:
        'Нико нема право да ти узме документа или слободу. Ако не можеш да говориш, склони се на сигурно и јави се чим можеш. За сумњу на трговину људима: 0800/100-388.',
    };
  }
  if (najtezi === 2 || zbir >= 3) {
    const lekovi = oznaceni.includes('lekovi') ? 'Не прекидај терапију: јави се свом лекару. ' : '';
    return {
      klasa: 's2',
      naslov: 'Стани. Ово личи на превару',
      tekst:
        lekovi +
        'Не плаћај и не иди сам. Сачувај поруке и данас то испричај некоме коме верујеш. Ако си већ нешто дао, погледај део „Ако си преварен“.',
    };
  }
  if (zbir > 0) {
    return {
      klasa: 's1',
      naslov: 'Опрез',
      tekst:
        'То још није доказ преваре, али јесте разлог да застанеш. Преспавај одлуку, распитај се о човеку и питај некога са стране. Поштена понуда ће сачекати.',
    };
  }
  return {
    klasa: '',
    naslov: 'Означи прве знаке',
    tekst: 'Довољан је и један тежак знак, на пример тајност или претња, да одмах станеш.',
  };
}
