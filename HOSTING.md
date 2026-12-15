# Hosting og domene for borsainvitational.no

Legg denne i prosjektmappen ved siden av CLAUDE.md. Den beskriver oppsettet slik det var sist vi jobbet med det, og hva som må sjekkes før Claude Code endrer noe.

## Slik er det satt opp i dag

* Domenet borsainvitational.no er registrert hos Domeneshop. Det er der domenet fornyes og betales
* Nameserverne hos Domeneshop er byttet bort fra de gamle (ns1, ns2 og ns3 hos hyp.net) til Cloudflare:
  * dale.ns.cloudflare.com
  * ursula.ns.cloudflare.com
* DNS styres dermed fra Cloudflare, ikke Domeneshop. Alle DNS-endringer gjøres i Cloudflare. Domeneshop sine DNS-innstillinger gjelder ikke lenger
* Nettsiden ligger i Cloudflare Pages, prosjektet heter borsainvitational (adresse borsainvitational.pages.dev)
* Siden ble publisert med Direct Upload: én fil (index.html) lastes opp manuelt, uten GitHub
* Tidligere lå siden på Netlify, men den nådde bruksgrensen og viste "Site not available". Netlify er ikke lenger i bruk
* DNS ble sjekket på dnschecker.org og viste grønt rundt om i verden

## Det som ikke ble bekreftet

Dette må sjekkes først, jeg vet ikke status:

1. **SSL:** Nettleseren viste feilen ERR_SSL_VERSION_OR_CIPHER_MISMATCH. SSL-modus i Cloudflare var Full. Ukjent om feilen er borte
2. **Egendefinert domene på Pages:** Da Carl la til borsainvitational.no under Custom domains i Pages-prosjektet, kom meldingen "That domain has already been added to your account". Ukjent om domenet er koblet til Pages-prosjektet, eller til noe annet (for eksempel et Workers-prosjekt som ble opprettet ved en feil tidligere)
3. **Workers eller Pages:** Et Workers-prosjekt ble opprettet ved en feil før Pages-prosjektet. Sjekk Workers og Pages i Cloudflare-dashbordet, og at det ikke ligger et gammelt Workers-prosjekt som har domenet

## Sjekkliste (gjør dette før du endrer noe)

* Åpne https://borsainvitational.no og https://www.borsainvitational.no. Viser begge siden uten sikkerhetsfeil?
* Cloudflare, Workers & Pages, prosjektet borsainvitational, fanen Custom domains: står domenet der som Active?
* Cloudflare, domenet borsainvitational.no, DNS: finnes det en CNAME for @ (og www) som peker mot borsainvitational.pages.dev? (Cloudflare tillater CNAME på rot via flattening.)
* Cloudflare, SSL/TLS: bruk Full eller Full (strict). Aldri Flexible
* Cloudflare, domenet, Overview: status skal være Active
* Domeneshop: bekreft at nameserverne fortsatt er dale og ursula

## Viktig ved bytte til GitHub og Claude Code

Et Pages-prosjekt som er laget med Direct Upload kan ikke senere kobles til GitHub. Det er en begrensning hos Cloudflare. For å få automatisk deploy fra GitHub må du lage et nytt Pages-prosjekt med Git-integrasjon og flytte det egendefinerte domenet dit. Rekkefølge:

1. Legg prosjektet på GitHub (privat repo)
2. Cloudflare, Workers & Pages, Create, Pages, Connect to Git. Velg repoet
3. Bygg-innstillinger: hvis Vite, bruk build command `npm run build` og output directory `dist`. Hvis ren HTML uten bygg, ingen build command og output directory `/` eller mappen siden ligger i
4. Test på det nye prosjektets pages.dev-adresse
5. Fjern borsainvitational.no fra det gamle prosjektet (Custom domains, Remove), legg det så til på det nye. Ta det på et rolig tidspunkt, siden siden kan være nede noen minutter
6. Ikke slett det gamle prosjektet før det nye fungerer

## Anders

Gi Anders tilgang slik at han kan jobbe uten å dele Carls Cloudflare-pålogging:
* Gi ham tilgang til GitHub-repoet (collaborator)
* Gi ham et eget Cloudflare-medlem på kontoen hvis han skal kunne se deploy, eller la deploy skje automatisk fra GitHub og la ham bare pushe kode

## Ikke gjør

* Ikke bytt nameservere tilbake til Domeneshop uten å vite hvorfor. DNS styres i Cloudflare
* Ikke legg inn passord, API-nøkler eller tokens i koden eller i GitHub
