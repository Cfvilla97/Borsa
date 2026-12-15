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
    <a class="hero__valgt" href="#historikk">
      ${arr.valgtAvBilde ? `<img src="${import.meta.env.BASE_URL}bilder/${esc(arr.valgtAvBilde)}" alt="" width="40" height="40" />` : ''}
      <span>Destinasjon valgt av ${esc(arr.valgtAv)}, vinner 2026</span>
    </a>
  `;

  visNedtelling(el.querySelector('[data-nedtelling]'));
  leggTilVideo(el.querySelector('.hero__bilde'));
}

// Bakgrunnsvideoen legges til med JavaScript i stedet for i HTML, slik at
// vi kan hoppe over den for de som har bedt om mindre bevegelse eller
// sparer data. De ser bare stillbildet, som allerede ligger i CSS.
function leggTilVideo(beholder) {
  const rolig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sparerData = navigator.connection?.saveData;
  if (rolig || sparerData) return;

  const video = document.createElement('video');
  // muted og playsinline må til for at mobiler skal spille av automatisk
  video.muted = true;
  video.loop = true;
  video.autoplay = true;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.preload = 'auto';
  video.poster = `${import.meta.env.BASE_URL}bilder/torreby-hero-poster.webp`;
  video.src = `${import.meta.env.BASE_URL}video/torreby-hero.mp4`;
  // Videoen tones inn først når den faktisk spiller, så det ikke blinker
  video.addEventListener('playing', () => video.classList.add('er-klar'), { once: true });
  beholder.prepend(video);
  video.play().catch(() => {});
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
