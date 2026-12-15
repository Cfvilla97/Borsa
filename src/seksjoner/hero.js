// Forsiden: rolig bakgrunnsbilde, navn, dato, sted og nedtelling.
import arr from '../data/arrangement.json';
import { esc } from './felles.js';

export function lagHero(el) {
  el.innerHTML = `
    <div class="hero__bilde" aria-hidden="true"></div>
    <div class="hero__innhold">
      <p class="overlinje overlinje--lys">${esc(arr.datoTekst)}</p>
      <h1 class="hero__tittel">
        <span>Børsa</span>
        <em>Invitational</em>
        <span class="hero__aar">${arr.aar}</span>
      </h1>
      <p class="hero__tagline">${esc(arr.tagline)}</p>
      <p class="hero__sted">${esc(arr.sted)} · ${esc(arr.region)}</p>
      <div class="hero__nedtelling" data-nedtelling></div>
      <a class="knapp knapp--gull" href="#slottet">Gå inn</a>
    </div>
    <p class="hero__valgt">Destinasjon valgt av ${esc(arr.valgtAv)}, vinner 2026</p>
  `;

  visNedtelling(el.querySelector('[data-nedtelling]'));
}

// Viser antall dager til første dag. Vi regner i hele dager fordi timer og
// minutter gir uro i et rolig design. Etter at turneringen har startet,
// byttes teksten ut.
function visNedtelling(el) {
  const start = new Date(`${arr.start}T00:00:00`);
  const slutt = new Date(`${arr.slutt}T23:59:59`);
  const naa = new Date();
  const dager = Math.ceil((start - naa) / 86_400_000);

  if (naa > slutt) {
    el.textContent = 'Takk for i år';
  } else if (naa >= start) {
    el.textContent = 'Turneringen er i gang';
  } else {
    el.innerHTML = `<strong>${dager}</strong><span>${dager === 1 ? 'dag igjen' : 'dager igjen'}</span>`;
  }
}
