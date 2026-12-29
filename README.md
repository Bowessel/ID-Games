# ID Games

Een mobiele party-cardgame. Spelers leggen de ID-kaarten op volgorde en raden samen welke geheime vraag de legger heeft gebruikt.

## Starten

De scripts zijn ES-modules. Daarom werkt de app alleen via een (lokale) webserver: `index.html` dubbelklikken (`file://`) blokkeert de browser. Start bijvoorbeeld in deze map:

```bash
python3 -m http.server 8000
```

Open daarna `http://localhost:8000`. In VS Code kan ook de extensie Live Server.

## Structuur

- `index.html` — pagina-opbouw en semantische HTML
- `assets/css/styles.css` — alle stijlen en responsive regels
- `assets/js/main.js` — startpunt: taal laden, vaste knoppen koppelen, cookietoestemming, service worker registreren
- `assets/js/game.js` — spelverloop (per editie onthoudt de browser welke vragen al geweest zijn, zodat er geen vraag terugkomt voordat ze allemaal aan bod zijn geweest): schermen, uitleg (ook swipen), instellen (speelwijze en aantal vragen), uitleg van "Op de lijn", rondes, vlaggen, opnieuw proberen na een fout antwoord, onthulling en antwoord vorige ronde (tik op "Ronde N")
- `assets/js/show.js` — goed geraden: verjaardagstoeters rollen onder de goede vraag vandaan met een beetje confetti; fout: de vraag schudt en wordt doorgestreept, de groep mag opnieuw (met geluid en trillen)
- `assets/js/settings.js` — aantal vragen per ronde (schuifbalk 2–12, standaard 10), de speelwijze ("Op volgorde" of "Op de lijn", standaard op volgorde), beide onthouden in de browser, en het instellingenpaneel (tandwiel) met taalkeuze en schakelaars voor geluidseffecten, muziek, trillen en statistieken
- `assets/js/music.js` — achtergrondmuziek per editie, live gemaakt met Web Audio (geen muziekbestanden)
- `assets/js/audio.js` — gedeelde Web Audio-context voor muziek en geluidseffecten
- `assets/js/haptics.js` — trillen bij goed/fout antwoord (Android: vibrate, iPhone: haptische tik via iOS 18-schakelaar)
- `assets/js/assets.js` — SVG-illustraties (spelregels en "Op de lijn"), kleurthema's per uitlegstap, de icoontjes van de speelwijzen en het vlag-icoon
- `assets/js/analytics.js` — Google Tag Manager (laadt alleen na toestemming)
- `assets/js/consent.js` — cookietoestemming: balkje bij het eerste bezoek, schakelaar "Statistieken (cookies)" in de instellingen
- `assets/js/agegate.js` — 18+-bevestiging voordat Spicy start (één keer per sessie)
- `assets/js/modes.js` — edities (Classic, Spicy, Work, Goofy): vragen laden en het kleurthema van de editie
- `assets/js/i18n/index.js` — taalbeheer: gekozen taal onthouden, vertalen, vaste teksten op de pagina
- `assets/js/i18n/<taal>.js` — schermteksten, spelregels (`steps`) en de uitleg van "Op de lijn" (`lineSteps`) per taal
- `assets/data/id-games-<editie>.json` — de vragen per editie (Nederlands, de bron)
- `assets/data/id-games-<editie>.<taal>.json` — vertaling van die vragen (en, de, es, fr, it, pt), gekoppeld via `nr`
- `assets/js/platform.js` — herkent of het spel als iPhone-app (Capacitor) draait; daar geen statistieken en trillen via de Haptics-plugin
- `manifest.json` — maakt de site installeerbaar als app op het beginscherm
- `sw.js` — service worker: eerst netwerk, zonder verbinding uit de opgeslagen kopie (spelen bij slecht wifi). Nieuwe JS-bestanden toevoegen aan de lijst `JS` erin
- `favicon.png` — logo (48×48, kopie van logo-rond-48.png) voor Google-zoekresultaten, vaste link https://id-games.nl/favicon.png; niet verplaatsen of hernoemen
- `assets/images/` — logo-rond-16/32/48 (favicon), 192/512 (manifest) en apple-touch-icon (iPhone-beginscherm)
- `logo-rond.svg` — origineel van het logo (vector), om nieuwe formaten van te maken; de site gebruikt het zelf niet

## Ondersteunde talen

Nederlands, Engels, Duits, Spaans, Frans, Italiaans en Portugees.

## Uitbreiden

Nieuwe stijlen kunnen in `assets/css/styles.css` komen. Spellogica hoort in `assets/js/game.js`.

Een nieuwe vraag zet je in `assets/data/id-games-<editie>.json` met een nieuw `nr`. Zet de vertaling met hetzelfde `nr` in de zes vertaalbestanden van die editie; zonder vertaling toont het spel de Nederlandse vraag. Nieuwe schermteksten krijgen een sleutel in alle 7 taalbestanden.
