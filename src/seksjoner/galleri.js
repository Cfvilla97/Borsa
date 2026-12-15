// Lysbildeshow med bilder fra Torreby. Bildene ligger side om side i en
// rad du kan sveipe i (scroll-snap). Et lite tidsur blar videre av seg selv
// hvert par sekunder, men stopper når du selv tar på eller holder musen over,
// så det aldri kjemper mot den som ser på.
import data from '../data/galleri.json';
import { esc } from './felles.js';

export function lagGalleri(el) {
  const bilder = data.bilder;

  el.innerHTML = `
    <div class="galleri__rad" data-rad tabindex="0" aria-label="${esc(data.tittel)}">
      ${bilder
        .map(
          (b, i) => `
        <figure class="galleri__bilde" data-nr="${i}">
          <img src="${import.meta.env.BASE_URL}bilder/${esc(b.bilde)}" alt="${esc(b.tekst)}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" />
          <figcaption>${esc(b.tekst)}</figcaption>
        </figure>`
        )
        .join('')}
    </div>
    <div class="galleri__bunn">
      <p class="galleri__tittel">${esc(data.tittel)}</p>
      <div class="galleri__prikker" role="tablist">
        ${bilder.map((b, i) => `<button type="button" data-til="${i}" aria-label="Bilde ${i + 1}"></button>`).join('')}
      </div>
      <p class="galleri__kreditt">${esc(data.kreditt)}</p>
    </div>
  `;

  const rad = el.querySelector('[data-rad]');
  const prikker = [...el.querySelectorAll('[data-til]')];
  let naa = 0;

  const gaaTil = (i) => {
    naa = (i + bilder.length) % bilder.length;
    rad.scrollTo({ left: naa * rad.clientWidth, behavior: 'smooth' });
  };

  // Hvilket bilde som vises, leses av scrollposisjonen. Da stemmer prikkene
  // både når du sveiper selv og når showet blar videre.
  rad.addEventListener(
    'scroll',
    () => {
      naa = Math.round(rad.scrollLeft / rad.clientWidth);
      prikker.forEach((p, i) => p.setAttribute('aria-current', String(i === naa)));
    },
    { passive: true }
  );
  prikker[0].setAttribute('aria-current', 'true');
  prikker.forEach((p) => p.addEventListener('click', () => gaaTil(Number(p.dataset.til))));

  rad.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') gaaTil(naa + 1);
    if (e.key === 'ArrowLeft') gaaTil(naa - 1);
  });

  // Ingen automatisk bevegelse for de som har bedt om mindre animasjon.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let pause = false;
  const settPause = (verdi) => () => (pause = verdi);
  rad.addEventListener('pointerenter', settPause(true));
  rad.addEventListener('pointerleave', settPause(false));
  rad.addEventListener('touchstart', settPause(true), { passive: true });
  // Etter en sveip venter vi litt før showet tar over igjen.
  rad.addEventListener('touchend', () => setTimeout(settPause(false), 6000), { passive: true });

  // Showet går bare når galleriet er på skjermen, så det ikke bruker
  // batteri eller blar forbi bilder ingen ser.
  let synlig = false;
  new IntersectionObserver(([o]) => (synlig = o.isIntersecting), { threshold: 0.4 }).observe(rad);

  setInterval(() => {
    if (synlig && !pause && !document.hidden) gaaTil(naa + 1);
  }, data.sekunder * 1000);
}
