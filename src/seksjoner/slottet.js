// "Gå inn i slottet": en rekke rom du scroller gjennom. Selve animasjonen
// ligger i slottet.css og styres av scrollen (animation-timeline: view()).
// JavaScript her gjør bare to ting: lager rommene fra slottet.json, og holder
// den lille romvisningen øverst oppdatert.
import data from '../data/slottet.json';
import { esc, seksjonstopp, toneInnVedScroll } from './felles.js';

export function lagSlottet(el) {
  const rom = data.rom;

  el.innerHTML = `
    ${seksjonstopp('Torreby Slott', 'Gå <em>inn</em>', 'Fra slottstrappen til første tee. Scroll deg gjennom huset vi har for oss selv.')}
    <ol class="vandring__spor" aria-hidden="true">
      ${rom.map((r) => `<li data-spor="${r.id}">${esc(r.tittel)}</li>`).join('')}
    </ol>
    <div class="vandring">
      ${rom.map((r, i) => romHTML(r, i, rom.length)).join('')}
    </div>
  `;

  folgRom(el);

  // Reserve for nettlesere uten scroll-drevet animasjon: der gir vi rommene
  // en enkel inntoning i stedet.
  if (!CSS.supports('animation-timeline: view()')) {
    el.querySelectorAll('.rom__innhold').forEach((x) => x.classList.add('tone-inn'));
    toneInnVedScroll(el);
  }
}

function romHTML(r, i, antall) {
  // Uten bilde får rommet en fargeflate med tallet, slik at vandringen ser
  // gjennomtenkt ut også før vi har egne bilder.
  const bilde = r.bilde
    ? `<img src="${import.meta.env.BASE_URL}bilder/${esc(r.bilde)}" alt="${esc(r.alt)}" loading="lazy" decoding="async" />`
    : `<div class="rom__plassholder" aria-hidden="true"><span>${String(i + 1).padStart(2, '0')}</span></div>`;

  return `
    <article class="rom" id="rom-${esc(r.id)}" data-rom="${esc(r.id)}">
      <div class="rom__bilde">${bilde}</div>
      <div class="rom__innhold">
        <p class="rom__nummer">${i + 1} av ${antall}</p>
        <h3 class="rom__tittel">${esc(r.tittel)}</h3>
        <p class="rom__tekst">${esc(r.tekst)}</p>
      </div>
    </article>`;
}

// Markerer hvilket rom du står i, i den smale listen øverst.
function folgRom(el) {
  const spor = el.querySelectorAll('[data-spor]');
  const observator = new IntersectionObserver(
    (oppforinger) => {
      oppforinger.forEach((o) => {
        if (!o.isIntersecting) return;
        spor.forEach((s) =>
          s.classList.toggle('er-aktiv', s.dataset.spor === o.target.dataset.rom)
        );
      });
    },
    { rootMargin: '-50% 0px -50% 0px' }
  );
  el.querySelectorAll('[data-rom]').forEach((r) => observator.observe(r));
}
