/* Cookietoestemming: Google Tag Manager (analytics.js) laadt pas als de speler daar
   toestemming voor geeft. Zonder keuze verschijnt onderaan het openingsscherm een balkje;
   de keuze is later te wijzigen in de instellingen ("Statistieken (cookies)").
   Wie niets kiest en gewoon gaat spelen, krijgt geen cookies; bij een volgend bezoek
   komt de vraag terug.
   In de iPhone-app zijn er helemaal geen statistieken: geen balkje, geen schakelaar en
   Google Tag Manager wordt nooit geladen. */
import { isNativeApp } from "./platform.js";

const KEY = "idgame-consent";
const $ = (id) => document.getElementById(id);
let loaded = false;

export function getConsent() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

export function hasConsent() {
  return !isNativeApp() && getConsent() === "granted";
}

function loadAnalytics() {
  if (loaded || isNativeApp()) return;
  loaded = true;
  /* Apart laden: als een adblocker analytics.js tegenhoudt, blijft het spel gewoon werken. */
  import("./analytics.js").catch(() => {});
}

/* Google-cookies (_ga, _gid, _gat...) van dit domein weghalen na intrekken */
function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, "." + host.replace(/^www\./, "")];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!/^_(ga|gid|gat)/.test(name)) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/` + (d ? `; domain=${d}` : "");
    }
  }
}

export function setConsent(granted) {
  try { localStorage.setItem(KEY, granted ? "granted" : "denied"); } catch { /* alleen deze sessie */ }
  if (granted) loadAnalytics();
  else clearAnalyticsCookies();
  hideConsentBar();
  const toggle = $("statsToggle");
  if (toggle) toggle.checked = granted;
}

export function hideConsentBar() {
  $("consent").hidden = true;
}

export function initConsent() {
  if (isNativeApp()) {
    hideConsentBar();
    $("statsRow").hidden = true;
    return;
  }
  $("consentAccept").addEventListener("click", () => setConsent(true));
  $("consentDecline").addEventListener("click", () => setConsent(false));
  const choice = getConsent();
  if (choice === "granted") loadAnalytics();
  else if (choice === null) $("consent").hidden = false;
}
