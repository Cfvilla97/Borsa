// Lager både toppmenyen (desktop) og bunnmenyen (mobil) fra seksjonene på
// siden. Legger du til en ny <section data-seksjon="Navn"> i index.html,
// dukker den opp i menyen av seg selv.

const ikoner = {
  hjem: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  slottet: '<path d="M4 21V9l3-2V4h2v2l3-2 3 2V4h2v3l3 2v12zM10 21v-5h4v5"/>',
  banen: '<path d="M6 21V3l11 4-11 4M3 21h18"/>',
  konkurransen: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM5 5h3M16 5h3M5 5v2a3 3 0 0 0 3 3M19 5v2a3 3 0 0 1-3 3M12 13v4M8 21h8M10 17h4v4h-4z"/>',
  praktisk: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  historikk: '<path d="M12 7v5l3 2M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
};

export function lagMeny() {
  const seksjoner = [...document.querySelectorAll('[data-seksjon]')];

  document.querySelectorAll('[data-meny]').forEach((meny) => {
    meny.innerHTML = seksjoner
      .map(
        (s) => `
        <a href="#${s.id}" data-til="${s.id}">
          <svg viewBox="0 0 24 24" aria-hidden="true">${ikoner[s.id] ?? ''}</svg>
          <span>${s.dataset.seksjon}</span>
        </a>`
      )
      .join('');
  });

  // Markerer den seksjonen du er i, slik at menyen viser hvor du er.
  // rootMargin gjør at en seksjon regnes som aktiv når den fyller midten av
  // skjermen, ikke bare når den så vidt er synlig.
  const lenker = document.querySelectorAll('[data-til]');
  const observator = new IntersectionObserver(
    (oppforinger) => {
      oppforinger.forEach((o) => {
        if (!o.isIntersecting) return;
        lenker.forEach((l) =>
          l.classList.toggle('er-aktiv', l.dataset.til === o.target.id)
        );
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  seksjoner.forEach((s) => observator.observe(s));

  // Toppmenyen får fast bakgrunn når du har scrollet forbi toppbildet.
  const topp = document.querySelector('.topp');
  const sjekk = () => topp.classList.toggle('er-scrollet', window.scrollY > 40);
  window.addEventListener('scroll', sjekk, { passive: true });
  sjekk();
}
