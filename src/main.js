// Startpunktet for siden. Vite henter CSS og data herfra og bygger alt til
// én liten pakke. Hver seksjon har sin egen fil i src/seksjoner, slik at det
// er lett å finne og endre én del uten å lese hele koden.

import './stil/base.css';
import './stil/nav.css';
import './stil/hero.css';
import './stil/slottet.css';
import './stil/galleri.css';
import './stil/banen.css';
import './stil/konkurransen.css';
import './stil/praktisk.css';
import './stil/historikk.css';

import { lagMeny } from './seksjoner/meny.js';
import { lagHero } from './seksjoner/hero.js';
import { lagSlottet } from './seksjoner/slottet.js';
import { lagGalleri } from './seksjoner/galleri.js';
import { lagBanen } from './seksjoner/banen.js';
import { lagKonkurransen } from './seksjoner/konkurransen.js';
import { lagPraktisk } from './seksjoner/praktisk.js';
import { lagHistorikk } from './seksjoner/historikk.js';

lagHero(document.getElementById('hjem'));
lagSlottet(document.getElementById('slottet'));
lagGalleri(document.getElementById('galleri'));
lagBanen(document.getElementById('banen'));
lagKonkurransen(document.getElementById('konkurransen'));
lagPraktisk(document.getElementById('praktisk'));
lagHistorikk(document.getElementById('historikk'));

// Menyen lages til slutt, fordi den leser seksjonene som finnes på siden.
lagMeny();
