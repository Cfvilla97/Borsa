// Konkurransen: formatet per dag, ekstrakonkurranser og trekningen.
// Ingen spillernavn vises før trekning.json har lag i seg.
import arr from '../data/arrangement.json';
import format from '../data/format.json';
import trekning from '../data/trekning.json';
import { esc, seksjonstopp, toneInnVedScroll } from './felles.js';

export function lagKonkurransen(el) {
  el.innerHTML = `
    ${seksjonstopp('Formatet', 'Tre dager, tre <em>runder</em>', 'Poengene samles gjennom helgen. Vinneren velger neste års destinasjon.')}
    ${format.bekreftet ? '' : `<p class="merke merke--forelopig">Foreløpig · ${esc(format.grunnlag)}</p>`}
    <div class="dager">
      ${format.dager.map(dagHTML).join('')}
    </div>
    <h3 class="underoverskrift">Ekstrakonkurranser</h3>
    <ul class="ekstra">
      ${format.ekstra.map((x) => `<li class="tone-inn"><strong>${esc(x.navn)}</strong><span>${esc(x.tekst)}</span></li>`).join('')}
    </ul>
    <div class="trekning" data-trekning>${trekningHTML()}</div>
  `;
  toneInnVedScroll(el);
}

function dagHTML(d) {
  // Antall lag regnes ut fra antall spillere, så tallet stemmer selv om
  // påmeldingen endres. Går det ikke opp, sier vi det i stedet for å runde av.
  const lag = arr.antallSpillere / d.lagstorrelse;
  const lagTekst = Number.isInteger(lag)
    ? `${lag} ${d.lagstorrelse === 2 ? 'par' : `lag à ${d.lagstorrelse}`}`
    : `${arr.antallSpillere} spillere går ikke opp i lag à ${d.lagstorrelse}`;

  return `
    <article class="dag tone-inn">
      <p class="dag__dag">${esc(d.dag)} · ${esc(d.runde)}</p>
      <h3 class="dag__navn">${esc(d.navn)}</h3>
      <p class="dag__lag">${lagTekst}</p>
      <ul>${d.punkter.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </article>`;
}

function trekningHTML() {
  if (!trekning.lag.length) {
    return `
      <p class="overlinje">Lagene</p>
      <h3 class="trekning__tittel">Trekning kommer</h3>
      <p class="trekning__dato">${trekning.datoTekst ? esc(trekning.datoTekst) : 'Dato kommer'}</p>`;
  }
  return `
    <p class="overlinje">Lagene</p>
    <h3 class="trekning__tittel">Trekningen er klar</h3>
    <ol class="trekning__lag">
      ${trekning.lag
        .map((l) => `<li><strong>${esc(l.navn)}</strong><span>${l.spillere.map(esc).join(', ')}</span></li>`)
        .join('')}
    </ol>`;
}
