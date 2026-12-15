# Børsa Invitational 2027, prosjektnotat for Claude Code

Språk: norsk (bokmål). Eier: Carl Fredrik Villa (signerer "CF"). Arrangør: Anders Børseth. Anders skal lære å vedlikeholde prosjektet, så hold koden enkel og kommenter hvorfor, ikke bare hva.

## Mål
Bygg borsainvitational.no om til en fremoverrettet forhåndsvisning av Børsa Invitational 2027. Siden skal føles som en profesjonell, sømløs nettside, ikke et regneark. De fleste besøkende bruker mobil, så design mobil først.

## Bekreftede fakta 2027
* Dato: 21 til 23 mai 2027
* Sted: Torreby Golfklubb og Torreby Slott, Bohuslän, Sverige
* Adresse: Torreby Slott 70A, 455 93 Munkedal. Telefon +46 73 387 25 30, post@torrebyslott.se. Resepsjon mandag til søndag 08:00 til 22:00
* Antall påmeldte: 28 spillere
* Destinasjon valgt av 2026 vinner Fredrik Myhre
* Slottet har 7 suiter og 26 senger. Dere er 28, så to ekstra gjesteseng på hjul brukes
* Trekningen skjer utenfor nettet, før arrangementet. Resultatet sendes manuelt. Før trekningen vises "Trekning kommer" med dato. Ingen spillernavn på siden før trekningen
* Formatet for 2027 er IKKE bekreftet. Se åpne punkter

## Innhold som skal være med
1. Hero med rolig bakgrunn og kort tagline
2. Slottet: animert "gå inn" opplevelse (utsiden, resepsjon, biblioteket, selskapsstua, en suite, en leilighet, banen). Rekkefølgen er et forslag og kan endres
3. Banen: alle 18 hull med par, index og lengder per tee (data i torreby-hull.csv). Flyover bygges først når vi har tillatelse og materiale
4. Konkurranseoppsettet uten spillernavn
5. Praktisk info (adresse, innsjekk, WiFi, betaling)
6. Historikk 2024, 2025 og 2026

## Konkurranseformat 2026 (utgangspunkt, bekreft for 2027)
* Fredag: 4-mannsscramble, handicap 15 prosent, poeng 5 til 1 per lag
* Lørdag: Pro/AM shamble, pro 100 prosent handicap, AM 20 prosent, poeng 5 til 1, ekstra poeng til beste pro. Closest på alle par 3, longest på hull 1 og 14
* Søndag: 2-mannsscramble matchplay, handicap 25 prosent av lagets sum. Lag = rank n pluss rank n+10. Vinner får antall hull opp som poeng, ingen dormy. Mulligan: 1 på front og 1 på back per lag. Reverse mulligan: 1 på front og 1 på back på motstanderen. Closest på alle par 3, longest på hull 1 og 18
* Ekstra konkurranser: Split the G, Gone in 60 Seconds, Årets Happy Gilmore, Dune 2
* Med 28 spillere blir det 7 lag à 4 fredag og 14 par søndag (regn dette ut på nytt hvis formatet endres)

## Tekniske valg
* Flerfilsprosjekt med vanlig HTML, CSS og JS (Vite er greit). Ingen tung rammeverk med mindre det trengs
* Mobil først, nederste navigasjon på mobil, øvre meny på desktop
* Sømløse overganger med View Transitions og scroll-drevet animasjon for slottet. Ingen ekte 3D (Three.js)
* Bilder som WebP, lazy loading. Korte, lydløse videoloop under 5 MB
* Fonter: Cormorant, DM Sans, Libre Baskerville (Google Fonts, åpne)
* Palett: gull, mørk grønn, krem (samme stemning som dagens side)
* Hosting: Cloudflare Pages med automatisk deploy fra GitHub. Domenet borsainvitational.no ligger hos Domeneshop med Cloudflare nameservere
* Dagens side er én fil (index.html) med innebygde bilder. Den brukes kun som referanse for tekst og historikk, ikke som kodebase

## Opphavsrett og bilder
* Slottets bilder, tekster og video tilhører Torreby Slott. Banens bilder og hullkart tilhører Torreby GK og Caddee
* Muntlig tillatelse fra eieren til bruk av bilder er gitt (Carl forklarte formålet). Anbefaler en skriftlig bekreftelse på SMS
* Ikke kopier prosatekst fra deres sider. Skriv egne tekster
* Ikke lenk direkte til deres filer. Last ned og legg i prosjektet etter tillatelse
* Flyover og video: spør kansliet, kansliet@torrebygk.se, +46 524 285 30

## Verifiser før publisering
* Hulldataene er lest fra skjermbilder av Caddee-guiden og skal sjekkes mot scorekortet. Spesielt hull 13 (Vit 279 mot Gul 216) og hull 10 (alle tees 109)
* Slope og rating mangler
* Resultater fra søndag 2026 og endelig vinner er ikke lagt inn. Fredrik Myhre er oppgitt som vinner
* Rom og senger for 2027 må avklares
* Bonuspoeng i 2026 for Richard, Eric og Håvard er ikke verifisert

## Åpne punkter
* Formatet for 2027
* Romfordeling for 28 spillere
* Hva gangen gjennom slottet skal vise per rom, og hvilke egne bilder som finnes
* Når trekningen er, og hva som vises før den
* Flyover: video fra klubben eller tegnet kart

## Arbeidsmåte
* Foreslå strukturelle valg og forklar dem før du bygger
* Spør heller enn å gjette når noe er uklart
* Ikke bruk tankestrek eller bindestrek som skilletegn i tekst på siden
