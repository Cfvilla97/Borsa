// Praktisk info: adresse, kontakt og kort for innsjekk, rom, WiFi og betaling.
import info from '../data/praktisk.json';
import { esc, seksjonstopp, toneInnVedScroll } from './felles.js';

export function lagPraktisk(el) {
  const { adresse, kontakt } = info;
  // Telefonnummeret uten mellomrom, slik at "ring" fungerer på mobil.
  const tlf = kontakt.telefon.replaceAll(' ', '');

  el.innerHTML = `
    ${seksjonstopp('Før du reiser', 'Praktisk <em>info</em>')}
    <div class="praktisk__rad">
      <article class="info-kort info-kort--adresse tone-inn">
        <h3>${esc(adresse.navn)}</h3>
        <p>${adresse.linjer.map(esc).join('<br />')}</p>
        <a class="knapp knapp--gronn" href="${esc(adresse.kart)}" target="_blank" rel="noopener">Åpne i kart</a>
      </article>
      <article class="info-kort tone-inn">
        <h3>Resepsjonen</h3>
        <p>${esc(kontakt.resepsjon)}</p>
        <p><a href="tel:${esc(tlf)}">${esc(kontakt.telefon)}</a><br /><a href="mailto:${esc(kontakt.epost)}">${esc(kontakt.epost)}</a></p>
      </article>
    </div>
    <div class="praktisk__rutenett">
      ${info.kort
        .map(
          (k) => `
        <article class="info-kort tone-inn">
          <h3>${esc(k.tittel)}${k.avklares ? ' <span class="merke merke--liten">Avklares</span>' : ''}</h3>
          <p>${esc(k.tekst)}</p>
        </article>`
        )
        .join('')}
    </div>
  `;
  toneInnVedScroll(el);
}
