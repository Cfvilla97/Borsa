// Små hjelpere som flere seksjoner bruker.

// Gjør tekst trygg å sette inn i HTML. Data kommer fra våre egne JSON-filer,
// men det koster lite å være forsiktig, og det hindrer at et tegn som < i en
// tekst ødelegger siden.
export function esc(tekst) {
  return String(tekst ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Overskrift som er lik i alle seksjoner, så de ser ut som én familie.
export function seksjonstopp(overlinje, tittel, ingress = '') {
  return `
    <header class="seksjon__topp">
      <p class="overlinje">${esc(overlinje)}</p>
      <h2 class="seksjon__tittel">${tittel}</h2>
      ${ingress ? `<p class="ingress">${esc(ingress)}</p>` : ''}
    </header>`;
}

// Kjører en endring på siden med View Transition hvis nettleseren støtter det.
// Uten støtte skjer endringen bare direkte, så ingenting går i stykker.
export function medOvergang(endring) {
  const rolig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || rolig) {
    endring();
    return;
  }
  document.startViewTransition(endring);
}

// Lar elementer med klassen "tone-inn" gli rolig inn når de kommer på skjermen.
// Brukes som reserve der CSS scroll-animasjon ikke støttes.
export function toneInnVedScroll(rot = document) {
  const elementer = rot.querySelectorAll('.tone-inn');
  if (!('IntersectionObserver' in window)) {
    elementer.forEach((el) => el.classList.add('er-synlig'));
    return;
  }
  const observator = new IntersectionObserver(
    (oppforinger) => {
      oppforinger.forEach((o) => {
        if (o.isIntersecting) {
          o.target.classList.add('er-synlig');
          observator.unobserve(o.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  elementer.forEach((el) => observator.observe(el));
}
