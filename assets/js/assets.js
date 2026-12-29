/* Beeldmateriaal: inline SVG-illustraties, kleurthema's en het vlag-icoon. */

/* Kleurrijke ID-kaart definitie voor de illustraties. De themakleuren staan hier als variabele:
   de kleurregels in styles.css werken niet binnen <use>. */
const CARD = '<defs><g id="idc">'
 + '<rect width="78" height="50" rx="8" fill="#FFFFFF" stroke="#14171F" stroke-width="2"/>'
 + '<rect x="9" y="10" width="20" height="30" rx="4" style="fill:var(--cobalt-soft);stroke:var(--cobalt)" stroke-width="1.6"/>'
 + '<circle cx="19" cy="21" r="4" style="fill:var(--cobalt)"/>'
 + '<path d="M13 33c0-3 12-3 12 0" style="stroke:var(--cobalt)" stroke-width="1.6" stroke-linecap="round" fill="none"/>'
 + '<path d="M36 16h32M36 25h23M36 34h28" stroke="#14171F" stroke-width="2" stroke-linecap="round"/>'
 + '</g></defs>';

/* Illustratie per uitlegstap, in dezelfde volgorde als `steps` in de taalbestanden */
export const ART = [
/* 1 ID's op tafel */
'<svg viewBox="0 0 260 160" aria-hidden="true">' + CARD
 + '<path d="M16 142h228" stroke="#14171F" stroke-width="2" stroke-linecap="round"/>'
 + '<use href="#idc" transform="translate(36 30) rotate(-10)"/>'
 + '<use href="#idc" transform="translate(132 22) rotate(7)"/>'
 + '<use href="#idc" transform="translate(28 76) rotate(5)"/>'
 + '<use href="#idc" transform="translate(130 82) rotate(-6)"/>'
 + '</svg>',
/* 2 geheime vraag */
'<svg viewBox="0 0 260 160" aria-hidden="true">'
 + '<rect x="70" y="10" width="64" height="98" rx="13" fill="#FF5A5F" stroke="#14171F" stroke-width="2.2"/>'
 + '<text x="102" y="73" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="44" fill="#FFFFFF">?</text>'
 + '<g fill="#FFFFFF" stroke="#14171F" stroke-width="1.8">'
 + '<circle cx="46" cy="133" r="13"/><circle cx="158" cy="133" r="13"/><circle cx="214" cy="133" r="13"/></g>'
 + '<circle cx="102" cy="133" r="14" fill="#F59E0B" stroke="#14171F" stroke-width="2"/>'
 + '<path d="M102 127v12M96 133h12" stroke="#14171F" stroke-width="2.2" stroke-linecap="round"/>'
 + '</svg>',
/* 3 volgorde leggen: dezelfde ID-pasjes als bij "Op de lijn", maar zonder lijn */
'<svg viewBox="0 0 260 180" aria-hidden="true">' + CARD
 + '<text x="144" y="12" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="9.5" letter-spacing="2" fill="#2563EB">MEEST</text>'
 + '<use href="#idc" transform="translate(109.15 18) scale(.893)"/>'
 + '<use href="#idc" transform="translate(109.15 70.67) scale(.893)"/>'
 + '<use href="#idc" transform="translate(109.15 123.33) scale(.893)"/>'
 + '<path d="M78 22v142" stroke="#14171F" stroke-width="2" stroke-linecap="round"/>'
 + '<path d="M78 164l-5-8M78 164l5-8" stroke="#14171F" stroke-width="2" stroke-linecap="round"/>'
 + '<text x="144" y="178" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="9.5" letter-spacing="2" fill="#525866">MINST</text>'
 + '</svg>',
/* 4 overleggen */
'<svg viewBox="0 0 260 160" aria-hidden="true">'
 + '<path d="M22 20h112a10 10 0 0110 10v34a10 10 0 01-10 10H60l-18 16V74H22a10 10 0 01-10-10V30a10 10 0 0110-10z" fill="#F59E0B" stroke="#14171F" stroke-width="2" stroke-linejoin="round"/>'
 + '<path d="M36 40h72M36 54h46" stroke="#14171F" stroke-width="2.2" stroke-linecap="round"/>'
 + '<path d="M238 76H142a10 10 0 00-10 10v30a10 10 0 0010 10h64l16 14v-14h16a10 10 0 0010-10V86a10 10 0 00-10-10z" fill="#FFFFFF" stroke="#14171F" stroke-width="2" stroke-linejoin="round"/>'
 + '<path d="M154 94h64M154 108h40" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round"/>'
 + '</svg>',
/* 5 kiezen uit de vragenlijst: vier vragen, waarvan er een gevlagd is */
'<svg viewBox="0 0 260 160" aria-hidden="true">'
 + '<rect x="20" y="12" width="220" height="28" rx="8" fill="#FFFFFF" stroke="#14171F" stroke-width="1.8"/>'
 + '<g transform="translate(30 18) scale(.8)" stroke="#8C93A3" stroke-linecap="round" stroke-linejoin="round">'
   + '<path d="M3.1 2.3v15.4" fill="none" stroke-width="2.4"/>'
   + '<path d="M3.1 3.3 13.8 6.8 3.1 10.3Z" fill="none" stroke-width="2.2"/></g>'
 + '<path d="M56 26h124" stroke="#8C93A3" stroke-width="2" stroke-linecap="round"/>'
 + '<rect x="20" y="48" width="220" height="28" rx="8" fill="#F59E0B" fill-opacity=".18" stroke="#14171F" stroke-width="2.2"/>'
 + '<g transform="translate(30 54) scale(.8)" stroke="#14171F" stroke-linecap="round" stroke-linejoin="round">'
   + '<path d="M3.1 2.3v15.4" fill="none" stroke-width="2.4"/>'
   + '<path d="M3.1 3.3 13.8 6.8 3.1 10.3Z" fill="#FF5A5F" stroke-width="2.2"/></g>'
 + '<path d="M56 62h152" stroke="#14171F" stroke-width="2.6" stroke-linecap="round"/>'
 + '<rect x="20" y="84" width="220" height="28" rx="8" fill="#FFFFFF" stroke="#14171F" stroke-width="1.8"/>'
 + '<g transform="translate(30 90) scale(.8)" stroke="#8C93A3" stroke-linecap="round" stroke-linejoin="round">'
   + '<path d="M3.1 2.3v15.4" fill="none" stroke-width="2.4"/>'
   + '<path d="M3.1 3.3 13.8 6.8 3.1 10.3Z" fill="none" stroke-width="2.2"/></g>'
 + '<path d="M56 98h98" stroke="#8C93A3" stroke-width="2" stroke-linecap="round"/>'
 + '<rect x="20" y="120" width="220" height="28" rx="8" fill="#FFFFFF" stroke="#14171F" stroke-width="1.8"/>'
 + '<g transform="translate(30 126) scale(.8)" stroke="#8C93A3" stroke-linecap="round" stroke-linejoin="round">'
   + '<path d="M3.1 2.3v15.4" fill="none" stroke-width="2.4"/>'
   + '<path d="M3.1 3.3 13.8 6.8 3.1 10.3Z" fill="none" stroke-width="2.2"/></g>'
 + '<path d="M56 134h136" stroke="#8C93A3" stroke-width="2" stroke-linecap="round"/>'
 + '</svg>'
];

/* Thema-accenten per uitlegstap: [accent, zachte achtergrond]. CSS-variabelen, zodat ze
   meekleuren met het thema van de gekozen editie (zie [data-mode] in styles.css). */
export const STEP_THEMES = [
  ["var(--cobalt)", "var(--cobalt-soft)"],   /* hoofdkleur van de editie */
  ["var(--rule2)", "var(--rule2-soft)"],     /* eigen kleur per editie, zie --rule2 in styles.css */
  ["var(--cobalt)", "var(--cobalt-soft)"],
  ["var(--rule4)", "var(--rule4-soft)"],
  ["var(--cobalt)", "var(--cobalt-soft)"]   /* laatste stap: weer de hoofdkleur van de editie */
];

/* ---------------------------------------------------------------
   SPEELWIJZE "OP DE LIJN"
   Tweede uitleg in hetzelfde kaartenscherm als de spelregels hierboven.
   De lijn staat rechtop, zoals hij op tafel ligt: 100% boven (het verst
   van je af), 0% onder. De ID's liggen links en rechts van de lijn.
   Alle vier dezelfde viewBox (260x180), zodat het plaatjesvlak niet
   verspringt als je doorklikt. De kleurcodes zijn dezelfde als hierboven,
   zodat de illustraties via de regels onderaan styles.css meekleuren
   met de gekozen editie.
   --------------------------------------------------------------- */

const AXIS_FONT = 'font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="13"';
const CARD_W = 60.84;   /* een ID op 78% van zijn eigen maat */
const CARD_H = 39;
const GAP = 16;         /* ruimte tussen de lijn en de rand van een pasje */

/* De lijn zelf: rechtop, met een dwarsbalk aan beide uiteinden en de twee labels */
const AXIS = (x, top, bottom) => `<path d="M${x} ${top}v${bottom - top}" stroke="#14171F" stroke-width="3" stroke-linecap="round"/>`
  + `<path d="M${x - 20} ${top}h40M${x - 20} ${bottom}h40" stroke="#14171F" stroke-width="3" stroke-linecap="round"/>`
  + `<text x="${x}" y="${top - 16}" text-anchor="middle" ${AXIS_FONT} fill="#2563EB">100%</text>`
  + `<text x="${x}" y="${bottom + 26}" text-anchor="middle" ${AXIS_FONT} fill="#525866">0%</text>`;

/* Een ID naast de lijn: side -1 is links ervan, 1 is rechts ervan, y is zijn punt op de lijn */
const MINI = (x, side, y) => `<use href="#idc" transform="translate(${side < 0 ? x - GAP - CARD_W : x + GAP} ${y - CARD_H / 2}) scale(.78)"/>`;
/* Het steeltje van zo'n pasje naar zijn punt op de lijn */
const STEM = (x, side, y) => `<path d="M${side < 0 ? x - GAP : x} ${y}h${GAP}" stroke="#14171F" stroke-width="2" stroke-linecap="round"/>`;
const POINT = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#14171F"/>`;

export const ART_LINE = [
/* 1 de lijn uitzetten: twee punten, verder nog niets */
'<svg viewBox="0 0 260 180" aria-hidden="true">'
 + '<path d="M54 44v94M54 44l-5 8M54 44l5 8M54 138l-5-8M54 138l5-8" stroke="#8C93A3" stroke-width="2" stroke-linecap="round" fill="none"/>'
 + '<path d="M118 65h24M118 91h24M118 117h24" stroke="#8C93A3" stroke-width="2" stroke-linecap="round"/>'
 + AXIS(130, 38, 144)
 + '<circle cx="130" cy="38" r="12" fill="#F59E0B" stroke="#14171F" stroke-width="2.4"/>'
 + '<circle cx="130" cy="144" r="12" fill="#FFFFFF" stroke="#14171F" stroke-width="2.4"/>'
 + '</svg>',
/* 2 elk ID ergens langs de lijn, links of rechts ervan */
'<svg viewBox="0 0 260 180" aria-hidden="true">' + CARD
 + AXIS(130, 32, 148)
 + STEM(130, -1, 52) + STEM(130, 1, 70) + STEM(130, -1, 128)
 + POINT(130, 52) + POINT(130, 70) + POINT(130, 128)
 + MINI(130, -1, 52) + MINI(130, 1, 70) + MINI(130, -1, 128)
 + '</svg>',
/* 3 afstand telt mee; even sterk deelt een punt en ligt op dezelfde hoogte */
'<svg viewBox="0 0 260 180" aria-hidden="true">' + CARD
 + AXIS(130, 32, 148)
 + STEM(130, -1, 54) + STEM(130, 1, 54) + STEM(130, 1, 128)
 + POINT(130, 128)
 + MINI(130, -1, 54) + MINI(130, 1, 54) + MINI(130, 1, 128)
 + '<circle cx="130" cy="54" r="12" fill="#F59E0B" stroke="#14171F" stroke-width="2.2"/>'
 + '<path d="M124 51h12M124 58h12" stroke="#14171F" stroke-width="2.4" stroke-linecap="round"/>'
 + '<path d="M34 60v62M34 60l-5 8M34 60l5 8M34 122l-5-8M34 122l5-8" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" fill="none"/>'
 + '</svg>',
/* 4 de rest leest de lijn en overlegt */
'<svg viewBox="0 0 260 180" aria-hidden="true">' + CARD
/* Eigen, krappere opzet: de lijn met kleinere pasjes links, de twee wolkjes in een
   vrije kolom rechts, zodat ze nergens overheen vallen. */
 + '<path d="M70 32v116" stroke="#14171F" stroke-width="3" stroke-linecap="round"/>'
 + '<path d="M50 32h40M50 148h40" stroke="#14171F" stroke-width="3" stroke-linecap="round"/>'
 + `<text x="70" y="16" text-anchor="middle" ${AXIS_FONT} fill="#2563EB">100%</text>`
 + `<text x="70" y="174" text-anchor="middle" ${AXIS_FONT} fill="#525866">0%</text>`
 + '<path d="M58 50h12M70 92h12M58 134h12" stroke="#14171F" stroke-width="2" stroke-linecap="round"/>'
 + '<circle cx="70" cy="50" r="4" fill="#14171F"/><circle cx="70" cy="92" r="4" fill="#14171F"/><circle cx="70" cy="134" r="4" fill="#14171F"/>'
 + '<use href="#idc" transform="translate(9.6 34.5) scale(.62)"/>'
 + '<use href="#idc" transform="translate(82 76.5) scale(.62)"/>'
 + '<use href="#idc" transform="translate(9.6 118.5) scale(.62)"/>'
 + '<path d="M156 26h88a10 10 0 0110 10v18a10 10 0 01-10 10h-60l-14 12V64h-14a10 10 0 01-10-10V36a10 10 0 0110-10z" fill="#F59E0B" stroke="#14171F" stroke-width="2" stroke-linejoin="round"/>'
 + '<path d="M160 41h72M160 53h46" stroke="#14171F" stroke-width="2.2" stroke-linecap="round"/>'
 + '<path d="M156 100h88a10 10 0 0110 10v18a10 10 0 01-10 10h-60l-14 12v-12h-14a10 10 0 01-10-10v-18a10 10 0 0110-10z" fill="#FFFFFF" stroke="#14171F" stroke-width="2" stroke-linejoin="round"/>'
 + '<path d="M160 115h72M160 127h46" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round"/>'
 + '</svg>'
];

/* Kleuraccenten per kaart van "Op de lijn", zelfde opzet als STEP_THEMES */
export const LINE_THEMES = [
  ["var(--cobalt)", "var(--cobalt-soft)"],
  ["var(--rule2)", "var(--rule2-soft)"],
  ["var(--rule4)", "var(--rule4-soft)"],
  ["var(--cobalt)", "var(--cobalt-soft)"]
];


/* Icoontjes voor de twee speelwijze-tegels op het instellen-scherm */
export const PLAY_ICON_ROW =
  '<svg viewBox="0 0 64 46" aria-hidden="true">'
  + '<rect x="16" y="3" width="44" height="11" rx="3.5" fill="#2563EB" stroke="#14171F" stroke-width="2"/>'
  + '<rect x="16" y="17.5" width="44" height="11" rx="3.5" fill="#93C5FD" stroke="#14171F" stroke-width="2"/>'
  + '<rect x="16" y="32" width="44" height="11" rx="3.5" fill="#FFFFFF" stroke="#14171F" stroke-width="2"/>'
  + '<path d="M6 5v32M6 37l-3.5-5M6 37l3.5-5" stroke="#14171F" stroke-width="2" stroke-linecap="round" fill="none"/>'
  + '</svg>';

export const PLAY_ICON_LINE =
  '<svg viewBox="0 0 64 46" aria-hidden="true">'
  + '<path d="M32 5v36M25 5h14M25 41h14" stroke="#14171F" stroke-width="2.4" stroke-linecap="round"/>'
  + '<rect x="2" y="9" width="24" height="10" rx="3" fill="#FFFFFF" stroke="#14171F" stroke-width="2"/>'
  + '<rect x="38" y="19" width="24" height="10" rx="3" fill="#FFFFFF" stroke="#14171F" stroke-width="2"/>'
  + '<rect x="2" y="29" width="24" height="10" rx="3" fill="#FFFFFF" stroke="#14171F" stroke-width="2"/>'
  + '<circle cx="32" cy="14" r="3" fill="#14171F"/><circle cx="32" cy="24" r="3" fill="#14171F"/><circle cx="32" cy="34" r="3" fill="#14171F"/>'
  + '</svg>';

/* Vlag-icoon voor de vragenlijst */
const FLAG = '<path class="pole" d="M3.1 2.3v15.4"/>'
          + '<path class="cloth" d="M3.1 3.3 13.8 6.8 3.1 10.3Z"/>';

export function createFlag() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "flag");
  svg.setAttribute("viewBox", "0 0 17 20");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = FLAG;
  return svg;
}
