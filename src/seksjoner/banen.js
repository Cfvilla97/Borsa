// Banen: oversikt, valg av tee og ett kort per hull. Trykker du på et hull,
// åpnes en detaljvisning med alle tees. Data kommer fra bane.json.
import bane from '../data/bane.json';
import { esc, seksjonstopp, medOvergang } from './felles.js';

// Huskes mellom besøk, så du slipper å velge tee hver gang.
// try/catch fordi lagring kan være slått av i private faner
let valgtTee = bane.standardTee;
try {
  valgtTee = localStorage.getItem('borsa-tee') ?? valgtTee;
} catch {}
if (!bane.tees.some((t) => t.id === valgtTee)) valgtTee = bane.standardTee;

const sum = (liste) => liste.reduce((a, b) => a + b, 0);
const ut = bane.hull.slice(0, 9);
const inn = bane.hull.slice(9);

export function lagBanen(el) {
  el.innerHTML = `
    ${seksjonstopp(bane.bane, 'Atten <em>hull</em>', 'Par, index og lengde for hvert hull. Velg din tee, og trykk på et hull for detaljer.')}
    <div class="banen__fakta" data-fakta></div>
    ${kartHTML()}
    <div class="tee-valg" role="radiogroup" aria-label="Velg tee">
      ${bane.tees
        .map(
          (t) => `
        <button type="button" role="radio" data-tee="${t.id}" style="--tee:${t.farge}">
          <span class="tee-prikk"></span>${esc(t.navn)}
        </button>`
        )
        .join('')}
    </div>
    <h3 class="banen__ni">Ut</h3>
    <ol class="hull-liste" data-hull-ut></ol>
    <h3 class="banen__ni">Inn</h3>
    <ol class="hull-liste" data-hull-inn></ol>
    <p class="banen__merknad">Flyover av hvert hull kommer når vi har materiale fra klubben.</p>
  `;

  el.querySelectorAll('[data-tee]').forEach((knapp) =>
    knapp.addEventListener('click', () => {
      valgtTee = knapp.dataset.tee;
      try {
        localStorage.setItem('borsa-tee', valgtTee);
      } catch {}
      medOvergang(() => tegn(el));
    })
  );

  // Ett klikk-lytter på listene i stedet for ett per hull. Enklere å vedlikeholde.
  el.addEventListener('click', (e) => {
    const kort = e.target.closest('[data-hull]');
    if (kort) apneHull(Number(kort.dataset.hull));
  });

  tegn(el);
}

// Oversiktskartet vises bare hvis det er lagt inn i bane.json.
function kartHTML() {
  const k = bane.oversiktskart;
  if (!k) return '';
  return `
    <figure class="banen__kart">
      <img src="${import.meta.env.BASE_URL}bilder/${esc(k.bilde)}" alt="${esc(k.alt)}" loading="lazy" decoding="async" />
      <figcaption>${esc(k.kreditt)}</figcaption>
    </figure>`;
}

// Tegner tallene på nytt etter valgt tee.
function tegn(el) {
  el.querySelectorAll('[data-tee]').forEach((k) =>
    k.setAttribute('aria-checked', String(k.dataset.tee === valgtTee))
  );

  const lengde = (h) => h.lengder[valgtTee];
  const totalPar = sum(bane.hull.map((h) => h.par));
  el.querySelector('[data-fakta]').innerHTML = `
    <div><strong>${totalPar}</strong><span>Par</span></div>
    <div><strong>${tall(sum(bane.hull.map(lengde)))}</strong><span>Meter</span></div>
    <div>${bane.slope ? `<strong>${bane.slope}</strong>` : '<strong class="er-tom">kommer</strong>'}<span>Slope</span></div>
    <div>${bane.rating ? `<strong>${bane.rating}</strong>` : '<strong class="er-tom">kommer</strong>'}<span>Rating</span></div>
  `;

  el.querySelector('[data-hull-ut]').innerHTML = ut.map(kortHTML).join('') + sumHTML('Ut', ut);
  el.querySelector('[data-hull-inn]').innerHTML = inn.map(kortHTML).join('') + sumHTML('Inn', inn);
}

function kortHTML(h) {
  return `
    <li>
      <button type="button" class="hull-kort" data-hull="${h.hull}" style="view-transition-name: hull-${h.hull}">
        <span class="hull-kort__nr">${h.hull}</span>
        <span class="hull-kort__par">Par ${h.par}</span>
        <span class="hull-kort__lengde">${h.lengder[valgtTee]} m</span>
        <span class="hull-kort__index">Index ${h.index}</span>
        ${h.ikkeBekreftet ? '<span class="hull-kort__flagg" title="Lengden sjekkes">!</span>' : ''}
      </button>
    </li>`;
}

function sumHTML(navn, hull) {
  return `
    <li class="hull-sum">
      <span>${navn}</span>
      <span>Par ${sum(hull.map((h) => h.par))}</span>
      <span>${tall(sum(hull.map((h) => h.lengder[valgtTee])))} m</span>
    </li>`;
}

// Detaljvisningen bruker <dialog>, som gir lukking med Esc og riktig fokus
// for skjermlesere uten ekstra kode.
function apneHull(nr) {
  const dialog = document.querySelector('[data-hullvisning]');
  const h = bane.hull.find((x) => x.hull === nr);
  const forrige = nr === 1 ? 18 : nr - 1;
  const neste = nr === 18 ? 1 : nr + 1;
  const lengst = Math.max(...Object.values(h.lengder));

  // Kortet i listen og overskriften i dialogen får samme navn, slik at
  // nettleseren kan animere overgangen mellom dem.
  // To elementer kan ikke ha samme navn samtidig, så bare kortet du trykket
  // på beholder navnet sitt til dialogen tar det over.
  const kortene = document.querySelectorAll('.hull-kort');
  kortene.forEach((k) => {
    k.style.viewTransitionName = !dialog.open && Number(k.dataset.hull) === nr ? `hull-${nr}` : '';
  });

  const fyll = () => {
    kortene.forEach((k) => (k.style.viewTransitionName = ''));
    dialog.innerHTML = `
      <div class="hullvisning__topp" style="view-transition-name: hull-${nr}">
        <p class="overlinje">Hull</p>
        <p class="hullvisning__nr">${nr}</p>
        <p class="hullvisning__meta">Par ${h.par} · Index ${h.index}</p>
      </div>
      ${
        h.bilde
          ? `<figure class="hullvisning__kart"><img src="${import.meta.env.BASE_URL}bilder/${esc(h.bilde)}" alt="Hullkart for hull ${nr}" decoding="async" /><figcaption>Kart: Caddee</figcaption></figure>`
          : '<div class="hullvisning__flyover">Hullkart kommer</div>'
      }
      <ul class="hullvisning__tees">
        ${bane.tees
          .map(
            (t) => `
          <li class="${t.id === valgtTee ? 'er-valgt' : ''}" style="--tee:${t.farge}; --andel:${h.lengder[t.id] / lengst}">
            <span class="tee-prikk"></span>
            <span class="hullvisning__tee">${esc(t.navn)}</span>
            <span class="hullvisning__strek"></span>
            <span class="hullvisning__m">${h.lengder[t.id]} m</span>
          </li>`
          )
          .join('')}
      </ul>
      ${h.ikkeBekreftet ? `<p class="hullvisning__varsel">Lengdene på dette hullet sjekkes mot scorekortet.</p>` : ''}
      <nav class="hullvisning__nav">
        <button type="button" data-gaa="${forrige}" aria-label="Hull ${forrige}">‹ ${forrige}</button>
        <button type="button" data-lukk>Lukk</button>
        <button type="button" data-gaa="${neste}" aria-label="Hull ${neste}">${neste} ›</button>
      </nav>`;
    if (!dialog.open) dialog.showModal();
    // Dialogen setter fokus på første knapp, som ligger nederst. Vi starter
    // likevel øverst, så hullnummeret er det første du ser.
    dialog.scrollTop = 0;
  };

  medOvergang(fyll);

  dialog.onclick = (e) => {
    if (e.target === dialog || e.target.closest('[data-lukk]')) lukk(dialog);
    const gaa = e.target.closest('[data-gaa]');
    if (gaa) apneHull(Number(gaa.dataset.gaa));
  };
}

function lukk(dialog) {
  medOvergang(() => {
    dialog.close();
    // Gir kortene navnet tilbake, så neste åpning også animeres.
    document.querySelectorAll('.hull-kort').forEach((k) => {
      k.style.viewTransitionName = `hull-${k.dataset.hull}`;
    });
  });
}

// 5710 blir "5 710", som er norsk skrivemåte.
function tall(n) {
  return n.toLocaleString('nb-NO');
}
