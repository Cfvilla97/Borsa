# Børsa Invitational 2027

Nettsiden for borsainvitational.no. Vanlig HTML, CSS og JavaScript, satt sammen med [Vite](https://vite.dev).

## Kom i gang

Du trenger [Node.js](https://nodejs.org) (versjon 20 eller nyere).

```bash
npm install      # én gang, henter Vite
npm run dev      # starter siden lokalt på http://localhost:5173
npm run build    # lager den ferdige siden i mappen dist/
```

## Endre innhold

Nesten alt du trenger å endre ligger i `src/data`. Hver fil har et felt `_hvorfor` øverst som forklarer hva den styrer.

| Fil | Hva den styrer |
| --- | --- |
| `arrangement.json` | Dato, sted, antall spillere, tagline og nedtelling |
| `slottet.json` | Rommene i vandringen gjennom slottet, og rekkefølgen |
| `bane.json` | Par, index og lengder for alle 18 hull |
| `format.json` | Formatet per dag og ekstrakonkurranser |
| `trekning.json` | Trekningen. Tom liste gir "Trekning kommer" |
| `praktisk.json` | Adresse, kontakt, innsjekk, WiFi og betaling |
| `historikk.json` | Tidligere utgaver og resultater |

### Etter trekningen

Fyll inn `trekning.json` slik:

```json
{
  "dato": "2027-04-15",
  "datoTekst": "15. april 2027",
  "lag": [
    { "navn": "Lag 1", "spillere": ["Navn Navnesen", "Navn Navnesen"] }
  ]
}
```

### Bilder

Legg bilder i `public/bilder` som WebP, helst ikke bredere enn 1600 piksler. Skriv filnavnet i riktig JSON-fil (for eksempel `"bilde": "biblioteket.webp"` i `slottet.json`).

Bilder av slottet tilhører Torreby Slott, og bilder av banen tilhører Torreby GK og Caddee. De brukes med tillatelse. Ikke lenk direkte til deres nettsider, og ikke kopier tekst fra dem.

## Regler for tekst på siden

Ikke bruk tankestrek eller bindestrek som skilletegn i tekst. Skriv "21. til 23. mai", ikke "21.–23. mai".

## Struktur

```
index.html            skjelettet: seksjonene og menyene
src/main.js           startpunktet, kobler alt sammen
src/seksjoner/*.js    én fil per seksjon, lager innholdet fra data
src/stil/*.css        én stilfil per seksjon, pluss base.css og nav.css
src/data/*.json       alt innhold
public/bilder/        bilder, kopieres rett til den ferdige siden
```

## Publisering

Siden bygges og publiseres av Cloudflare Workers hver gang `main` oppdateres på GitHub.
Innstillinger i Cloudflare: byggkommando `npm run build`, deploy-kommando `npx wrangler deploy`.
wrangler.jsonc forteller Cloudflare at innholdet i `dist` skal serveres som statiske filer.
Se HOSTING.md for domene, DNS og hvordan det gamle Pages-prosjektet byttes ut.
