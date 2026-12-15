// Historikk: én blokk per år, nyeste først. Resultatlisten er lukket som
// standard, så siden ikke blir et regneark. Den åpnes med et trykk.
import data from '../data/historikk.json';
import { esc, seksjonstopp, toneInnVedScroll } from './felles.js';

export function lagHistorikk(el) {
  el.innerHTML = `
    ${seksjonstopp('Siden 2024', 'Tidligere <em>utgaver</em>', 'Hvert år velger vinneren neste destinasjon. Slik har det gått.')}
    <div class="tidslinje">
      ${data.aar.map(aarHTML).join('')}
    </div>
  `;
  toneInnVedScroll(el);
}

function aarHTML(a) {
  const bilde = a.bilde
    ? `<img class="utgave__bilde" src="${import.meta.env.BASE_URL}bilder/${esc(a.bilde)}" alt="${esc(a.tittel)}" loading="lazy" decoding="async" />`
    : '';
  // Et stående vinnerbilde får sin egen mørke ramme i stedet for det brede
  // bildeformatet, så det ikke blir beskåret.
  const vinner = a.vinnerbilde
    ? `<figure class="utgave__vinnerbilde"><img src="${import.meta.env.BASE_URL}bilder/${esc(a.vinnerbilde.bilde)}" alt="${esc(a.vinnerbilde.alt)}" loading="lazy" decoding="async" /><figcaption>Årets vinner ${a.aar}</figcaption></figure>`
    : '';
  const enhet = a.poengEnhet === 'stableford' ? 'p' : 'poeng';

  const resultater = a.resultater.length
    ? `
      <details class="utgave__resultater">
        <summary>Se resultatlisten</summary>
        <ol>
          ${a.resultater
            .map(
              (r) => `
            <li>
              <span class="plass">${r.plass}</span>
              <span class="navn">${esc(r.navn)}${r.merknad ? ` <small>(${esc(r.merknad)})</small>` : ''}</span>
              <span class="poeng">${r.poeng} ${enhet}</span>
            </li>`
            )
            .join('')}
        </ol>
      </details>`
    : a.merknad
      ? `<p class="utgave__merknad">${esc(a.merknad)}</p>`
      : '';

  return `
    <article class="utgave tone-inn">
      <p class="utgave__aar">${a.aar}</p>
      <div class="utgave__kropp">
        ${bilde}
        ${vinner}
        <h3>${esc(a.tittel)}</h3>
        <p class="utgave__bane">${esc(a.bane)}</p>
        <p class="utgave__vinner"><span>Vinner</span> ${esc(a.vinner)}</p>
        <p>${esc(a.tekst)}</p>
        ${resultater}
      </div>
    </article>`;
}
