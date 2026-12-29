/* Spelverloop: openingsscherm, uitleg, aantal vragen kiezen, rondes, vlaggen en onthulling.
   Elk scherm heeft één render-functie. Zo kan een taalwissel het huidige scherm
   opnieuw tekenen zonder dat de ronde, de vraag of de vlaggen verloren gaan. */
import { t, getSteps, getLineSteps, hasLineSteps } from "./i18n/index.js";
import { setMode, resetTheme, getMode, getModeNrs, getModeQuestions as getQuestions } from "./modes.js";
import { ART, STEP_THEMES, ART_LINE, LINE_THEMES, PLAY_ICON_ROW, PLAY_ICON_LINE, createFlag } from "./assets.js";
import { getQuestionCount, renderCountOptions, getPlay, setPlay, PLAY_ROW, PLAY_LINE } from "./settings.js";
import { playWin, playMiss, stopShow, nudge } from "./show.js";
import { playMusic, stopMusic } from "./music.js";

const SCREENS = ["s-home", "s-intro", "s-count", "s-hand", "s-secret", "s-guess", "s-reveal"];
const ROUND_SCREENS = ["s-hand", "s-secret", "s-guess", "s-reveal"];
const $ = (id) => document.getElementById(id);

let screen = "s-home";
let step = 0, round = 0, answer = 0;
let guide = "rules";       /* welke uitleg in beeld is: "rules" (spelregels) of "line" (op de lijn) */
let rulesStep = 0;         /* spelregel waar je was voordat je de uitleg van "Op de lijn" opende */
let roundOrder = [];
let prevAnswer = null;      /* antwoord van de vorige ronde (vraagnummer) */
let pick = null;           /* de gevlagde vraag waarmee de groep het laatst probeerde */
let lastRevealed = null;    /* antwoord van de laatst gespeelde ronde (voor "Ronde N") */
let repaintTimer = 0;
const used = new Set();    /* vragen die al getoond zijn (suggestie of antwoord) */
const marks = new Set();   /* wat de groep deze ronde onthoudt */
const wrongPicks = new Set();   /* vragen die de groep deze ronde al fout koos (doorgestreept) */

/* ---------- schermen en knoppen ---------- */
function show(id) {
  if (id !== "s-reveal") stopShow();   /* doorgeklikt: confetti en toeters opruimen */
  screen = id;
  hideLastAnswer();
  SCREENS.forEach((s) => { $(s).hidden = s !== id; });
  const st = $(id).querySelector(".stage");
  if (st) { st.style.animation = "none"; void st.offsetWidth; st.style.animation = ""; }
  window.scrollTo(0, 0);
}

/* Knoppenbalk onderaan: lijst van [tekst, css-klassen, actie] */
function setActions(list) {
  const bar = $("actions");
  bar.textContent = "";
  list.forEach(([text, cls, fn]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.className = cls;
    b.addEventListener("click", () => fn());
    bar.appendChild(b);
  });
}

/* Bovenin: "Kies modus", "Spelregels 2 / 5" of "Ronde 3". Tijdens een ronde is de tag
   klikbaar en toont hij het antwoord van de vorige ronde. */
function setTag(text, isRound) {
  const tag = $("tag");
  tag.classList.toggle("is-round", isRound);
  tag.textContent = text;
  tag.disabled = !isRound;
  if (isRound) tag.title = t("prevAnswerHint");
  else tag.removeAttribute("title");
}

/* ---------- antwoord vorige ronde ---------- */
function fillLastAnswer() {
  $("lastAnswerText").textContent = prevAnswer === null ? t("prevAnswerNone") : getQuestions()[prevAnswer];
}

function hideLastAnswer() {
  $("lastAnswer").hidden = true;
  $("tag").setAttribute("aria-expanded", "false");
}

function toggleLastAnswer() {
  if (!ROUND_SCREENS.includes(screen) || screen === "s-secret") return;
  if (!$("lastAnswer").hidden) { hideLastAnswer(); return; }
  fillLastAnswer();
  $("lastAnswer").hidden = false;
  $("tag").setAttribute("aria-expanded", "true");
}

function setRoundTag() {
  setTag(`${t("roundLabel")} ${round}`, true);
}

/* ---------- openingsscherm ---------- */
function renderHome() {
  resetTheme();
  setTag(t("chooseMode"), false);
  setActions([]);
  show("s-home");
}

/* ---------- uitleg ---------- */
/* Het kaartenscherm (s-intro) toont twee verschillende uitlegreeksen in dezelfde opmaak:
   de spelregels, en de speelwijze "Op de lijn". Eigen teksten, illustraties en accentkleuren. */
const GUIDES = {
  rules: { label: "rulesLabel", steps: getSteps, art: ART, themes: STEP_THEMES },
  line: { label: "lineLabel", steps: getLineSteps, art: ART_LINE, themes: LINE_THEMES }
};

function guideSteps() {
  return GUIDES[guide].steps();
}

/* "Op de lijn" staat in alle vier de edities en in alle talen waarvoor de uitleg
   geschreven is. De controle blijft staan als vangnet voor een nieuwe taal. */
function lineAvailable() {
  return hasLineSteps();
}

/* dir: 1 = vooruit, -1 = terug (de kaart schuift dan van die kant binnen), 0 = gewoon tonen */
function renderIntro(dir = 0) {
  const g = GUIDES[guide];
  const steps = g.steps();
  const [accent, soft] = g.themes[step];
  document.documentElement.style.setProperty("--step-accent", accent);
  document.documentElement.style.setProperty("--step-bg", soft);
  setTag(`${t(g.label)} ${step + 1} / ${steps.length}`, false);

  $("art").innerHTML = g.art[step];
  $("st-title").textContent = steps[step].title;
  $("st-body").textContent = steps[step].body;
  $("dots").innerHTML = steps.map((_, i) =>
    '<span class="dot' + (i === step ? " on" : "") + '"></span>').join("");

  const last = step === steps.length - 1;
  const acts = [[last ? t("start") : t("next"), "primary is-cobalt", nextStep]];
  if (step > 0) acts.push([t("back"), "quiet", prevStep]);
  if (guide === "line") acts.push([t("lineBackSetup"), "plain", closeLine]);
  else if (step === 0) {
    acts.push([t("skip"), "plain", renderCount]);
    acts.push([t("backHome"), "plain", showHome]);
  }
  setActions(acts);
  show("s-intro");
  slideIn(dir);
}

function nextStep() {
  if (step < guideSteps().length - 1) { step++; renderIntro(1); }
  /* De uitleg wordt vanaf het instellen-scherm geopend: alles staat al klaar, dus meteen spelen. */
  else if (guide === "line") startGame();
  else renderCount();
}

function prevStep() {
  if (step > 0) { step--; renderIntro(-1); }
}

const reducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function slideIn(dir) {
  const card = $("s-intro").querySelector(".intro-card");
  card.style.transition = "";
  card.style.transform = "";
  if (!dir || reducedMotion() || !card.animate) return;
  card.animate(
    [{ transform: `translateX(${dir * 70}px)`, opacity: 0 }, { transform: "none", opacity: 1 }],
    { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" }
  );
}

/* Swipen door de spelregels: naar links = volgende, naar rechts = vorige.
   Je moet een flink stuk vegen (40% van de kaartbreedte, minstens 120px); korter vegen
   laat de kaart terugveren. Alleen binnen de uitleg: op de eerste en laatste stap veert
   de kaart altijd terug. Verder na de uitleg gaat alleen via de knop "Begin het spel". */
function initSwipe() {
  const card = $("s-intro").querySelector(".intro-card");
  const threshold = () => Math.max(120, card.offsetWidth * 0.4);
  let startX = 0, startY = 0, dx = 0, axis = null, pointer = null;

  card.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointer = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    dx = 0;
    axis = null;
  });

  card.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointer) return;
    const mx = e.clientX - startX;
    const my = e.clientY - startY;
    if (axis === null && Math.hypot(mx, my) > 8) {
      axis = Math.abs(mx) > Math.abs(my) ? "x" : "y";
      if (axis === "x") {
        try { card.setPointerCapture(pointer); } catch { /* niet nodig */ }
      }
    }
    if (axis !== "x") return;
    const lastStep = guideSteps().length - 1;
    const atEdge = (mx < 0 && step === lastStep) || (mx > 0 && step === 0);
    dx = atEdge ? mx * 0.2 : mx;   /* rand van de uitleg: alleen een beetje meegeven */
    card.style.transition = "none";
    card.style.transform = `translateX(${dx}px) rotate(${dx / 45}deg)`;
  });

  const end = (e) => {
    if (e.pointerId !== pointer) return;
    pointer = null;
    if (axis !== "x") return;
    const lastStep = guideSteps().length - 1;
    const need = threshold();
    if (dx < -need && step < lastStep) { step++; renderIntro(1); return; }
    if (dx > need && step > 0) { step--; renderIntro(-1); return; }
    card.style.transition = "transform .3s cubic-bezier(.34,1.56,.64,1)";
    card.style.transform = "";
  };
  card.addEventListener("pointerup", end);
  card.addEventListener("pointercancel", end);
}
initSwipe();

/* ---------- aantal vragen kiezen (na de spelregels) ---------- */
function renderCount() {
  setTag(t("setupLabel"), false);
  renderCountOptions($("countOptions"));
  $("playPick").hidden = !lineAvailable();
  if (!lineAvailable()) setPlay(PLAY_ROW);
  syncPlayPick();
  setActions([
    [t("start"), "primary is-cobalt", startGame],
    [t("back"), "quiet", renderIntro]
  ]);
  show("s-count");
}

/* ---------- rondes ---------- */
/* Elke ronde worden zoveel vragen als ingesteld (standaard 10) willekeurig gekozen uit de
   vragen die nog NIET getoond zijn, als suggestie of als antwoord. Zo zie je geen enkele vraag
   twee keer totdat de pot op is (bijv. 100 vragen: 10 rondes van 10, of 20 rondes van 5).
   Past het aantal niet precies (bijv. 12 per ronde: na 8 rondes zijn er nog 4 over), dan
   komen eerst die laatste vragen aan bod en wordt de ronde aangevuld uit een nieuwe pot,
   zonder de vragen van de ronde ervoor.
   Welke vragen al geweest zijn wordt per editie in de browser onthouden (via "nr"). Terug
   naar het overzicht, de spelregels opnieuw of de pagina herladen begint dus niet opnieuw
   met vragen die je al gehad hebt. */
const SEEN_KEY = "idgame-seen-";

function saveSeen() {
  const nrs = getModeNrs();
  const data = {
    used: [...used].map((i) => nrs[i]),
    last: roundOrder.map((i) => nrs[i])
  };
  try { localStorage.setItem(SEEN_KEY + getMode(), JSON.stringify(data)); } catch { /* alleen deze sessie */ }
}

function loadSeen() {
  used.clear();
  roundOrder = [];
  let data = null;
  try { data = JSON.parse(localStorage.getItem(SEEN_KEY + getMode()) || "null"); } catch { /* niets opgeslagen */ }
  if (!data) return;
  const index = new Map(getModeNrs().map((nr, i) => [nr, i]));
  const toIndex = (list) => (Array.isArray(list) ? list : []).map((nr) => index.get(nr)).filter((i) => i !== undefined);
  toIndex(data.used).forEach((i) => used.add(i));
  roundOrder = toIndex(data.last);
  if (used.size >= index.size) used.clear();   /* alles al gehad: nieuwe pot */
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function drawRound() {
  const N = getQuestions().length;
  const WINDOW = Math.min(getQuestionCount(), N);
  const fresh = shuffle(Array.from({ length: N }, (_, i) => i).filter((i) => !used.has(i)));
  let order;
  if (fresh.length >= WINDOW) {
    order = fresh.slice(0, WINDOW);
  } else {
    /* Pot bijna op: de laatste nieuwe vragen eerst, aanvullen uit een nieuwe pot. Vragen van
       de vorige ronde alleen als het echt niet anders kan. */
    const leftover = new Set(fresh);
    const previous = new Set(roundOrder);
    const others = shuffle(Array.from({ length: N }, (_, i) => i).filter((i) => !leftover.has(i)));
    others.sort((a, b) => Number(previous.has(a)) - Number(previous.has(b)));
    const fill = others.slice(0, WINDOW - fresh.length);
    used.clear();   /* nieuwe pot: de aanvulling telt daarin straks als gebruikt */
    order = shuffle([...fresh, ...fill]);
  }
  roundOrder = order;
  answer = roundOrder[Math.floor(Math.random() * roundOrder.length)];
}

/* Pas als de groep de vragen echt ziet, tellen ze als gebruikt (en worden ze onthouden).
   Een ronde die wel getrokken is maar niet gespeeld (bijv. terug naar het overzicht na
   "Volgende ronde") kost dus geen vragen. */
function markRoundSeen() {
  roundOrder.forEach((i) => used.add(i));
  saveSeen();
}

function startGame() {
  round = 0;
  newRound();
}

function newRound() {
  prevAnswer = lastRevealed;
  pick = null;
  drawRound();
  round++;
  renderHand();
}

/* Overdracht: telefoon naar de legger */
function renderHand() {
  setRoundTag();
  setActions([[t("legger"), "primary is-cobalt", renderSecret]]);
  show("s-hand");
}

/* Geheime vraag, alleen voor de legger */
function renderSecret() {
  setRoundTag();
  $("tag").disabled = true;   /* legger ziet de geheime vraag: geen tweede vraag tonen */
  $("q").textContent = getQuestions()[answer];
  /* De instructie aan de legger volgt de gekozen speelwijze */
  $("secret-step-2").textContent = t(getPlay() === PLAY_LINE ? "secretStep2Line" : "secretStep2");
  setActions([[t("placed"), "primary is-cobalt", toGuess]]);
  show("s-secret");
  fitQuestion($("q"));
}

/* Verkleint de lettergrootte in stapjes van 5% (tot 1.2rem) zolang de tekst te breed is */
function fitQuestion(el) {
  el.style.fontSize = "";
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const min = 1.2 * rem;
  let size = parseFloat(getComputedStyle(el).fontSize);
  while (el.scrollWidth > el.clientWidth && size > min) {
    size = Math.max(min, size * 0.95);
    el.style.fontSize = size + "px";
  }
}
window.addEventListener("resize", () => {
  const s = $("s-secret");
  if (s && !s.hidden && s.offsetParent !== null) fitQuestion($("q"));
});

function toGuess() {
  markRoundSeen();
  marks.clear();
  wrongPicks.clear();
  renderGuess();
}

/* Raden: de groep zet vlaggen bij kansrijke vragen */
function renderGuess() {
  setRoundTag();
  paint($("list"), false);
  tally();
  guessActions();
  show("s-guess");
}

/* Knoppen onder het raden. Na een fout antwoord komt er "Helaas, probeer nog een keer"
   boven de knop en eronder de keuze om door te gaan naar de volgende vraag. */
function guessActions() {
  const acts = [[t("reveal"), "primary", tryReveal]];
  if (wrongPicks.size) acts.push([t("nextQuestion"), "plain", skipQuestion]);
  setActions(acts);
  if (wrongPicks.size && marks.size === 0) showFlagWarning(t("tryAgain"), "is-miss");
}

/* Onthullen kan pas als er precies één vraag gevlagd is. Anders trilt de knop
   en verschijnt er een zinnetje boven de knop.
   Goed: naar het onthulscherm met toeters. Fout: de vraag schudt "nee" en wordt
   doorgestreept; de groep mag opnieuw kiezen of naar de volgende vraag. */
function tryReveal() {
  if (marks.size !== 1) {
    showFlagWarning(marks.size === 0 ? t("flagNone") : t("flagOne"));
    nudge($("actions").querySelector("button"));
    return;
  }
  pick = [...marks][0];
  if (pick === answer) {
    renderReveal();
    playWin($("list2").querySelector("li.hit"));
    return;
  }
  wrongPicks.add(pick);
  marks.delete(pick);
  const wait = playMiss($("list").querySelector(`[data-q="${pick}"]`));
  tally();
  guessActions();
  clearTimeout(repaintTimer);   /* na het schudden de vraag doorstrepen */
  repaintTimer = setTimeout(() => { if (screen === "s-guess") paint($("list"), false); }, wait);
}

/* Opgeven: door naar de volgende vraag. Het antwoord is daarna te zien via "Ronde N". */
function skipQuestion() {
  lastRevealed = answer;
  newRound();
}

function showFlagWarning(text, kind = "") {
  let warn = $("flagWarn");
  if (!warn) {
    warn = document.createElement("p");
    warn.id = "flagWarn";
    warn.setAttribute("role", "alert");
    $("actions").prepend(warn);
  }
  warn.className = `flag-warn ${kind}`.trim();
  warn.textContent = text;
}

function hideFlagWarning() {
  const warn = $("flagWarn");
  if (warn) warn.remove();
  const btn = $("actions").querySelector("button.shake");
  if (btn) btn.classList.remove("shake");
}

/* Onthulling na een goed antwoord (de toeters starten in tryReveal, zodat een taalwissel
   ze niet herhaalt) */
function renderReveal() {
  setRoundTag();
  lastRevealed = answer;
  $("reveal-tip").textContent = t("winSub");
  paint($("list2"), true);
  setActions([
    [t("nextRound"), "primary is-cobalt", newRound],
    [t("rulesAgain"), "quiet", openRules],
    [t("backHome"), "plain", showHome]
  ]);
  show("s-reveal");
}

/* ---------- vragenlijst ---------- */
function questionText(i) {
  const span = document.createElement("span");
  span.className = "txt";
  span.textContent = getQuestions()[i];
  return span;
}

function paint(el, hit) {
  el.textContent = "";
  for (const i of roundOrder) {
    const li = document.createElement("li");
    if (hit) {
      li.className = (i === answer) ? (i === pick ? "hit picked" : "hit") : (wrongPicks.has(i) ? "wrong" : "miss");
      const row = document.createElement("div");
      row.className = "still";
      row.append(createFlag(), questionText(i));
      li.appendChild(row);
    } else {
      const out = wrongPicks.has(i);   /* al fout gekozen: doorgestreept, niet meer te kiezen */
      const b = document.createElement("button");
      b.type = "button";
      b.className = "row" + (marks.has(i) ? " on" : "") + (out ? " out" : "");
      b.dataset.q = String(i);
      b.disabled = out;
      b.setAttribute("aria-pressed", marks.has(i) ? "true" : "false");
      b.append(createFlag(), questionText(i));
      b.addEventListener("click", () => {
        if (wrongPicks.has(i)) return;
        const on = !marks.has(i);
        if (on) marks.add(i); else marks.delete(i);
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
        tally();
      });
      li.appendChild(b);
    }
    el.appendChild(li);
  }
}

function tally() {
  const n = marks.size;
  if (n === 1) hideFlagWarning();
  $("tally").textContent = n === 0 ? ""
    : n === 1 ? t("tallyOne") : t("tallyMany", { n });
}

/* ---------- publiek ---------- */
export function showHome() {
  stopShow();
  stopMusic();
  renderHome();
}

/* Kiest een editie (laadt zo nodig de vragen) en start de uitleg. Elke editie heeft een
   eigen vragenpot; welke vragen al geweest zijn blijft onthouden (zie drawRound). */
export async function startMode(id) {
  await setMode(id);
  playMusic(id);   /* achtergrondmuziek van deze editie (als muziek aan staat) */
  loadSeen();      /* verder waar deze editie was: geen vragen die al geweest zijn */
  marks.clear();
  wrongPicks.clear();
  prevAnswer = null;
  lastRevealed = null;
  pick = null;
  openRules();
}

export function openRules() {
  guide = "rules";
  step = 0;
  renderIntro();
}

/* Uitleg van de speelwijze "Op de lijn", geopend vanaf het instellen-scherm,
   in hetzelfde kaartenscherm als de spelregels */
function openLine() {
  rulesStep = step;
  guide = "line";
  step = 0;
  renderIntro(1);
}

/* Terug naar instellen. "Terug" op dat scherm gaat daarna weer naar de spelregels. */
function closeLine() {
  guide = "rules";
  step = rulesStep;
  renderCount();
}

/* ---------- speelwijze kiezen (op het instellen-scherm) ---------- */
function syncPlayPick() {
  const chosen = getPlay();
  for (const [id, value] of [["playRow", PLAY_ROW], ["playLine", PLAY_LINE]]) {
    const tile = $(id);
    tile.classList.toggle("on", chosen === value);
    tile.setAttribute("aria-pressed", String(chosen === value));
  }
}

function initPlayPick() {
  $("playRowArt").innerHTML = PLAY_ICON_ROW;
  $("playLineArt").innerHTML = PLAY_ICON_LINE;
  $("playRow").addEventListener("click", () => { setPlay(PLAY_ROW); syncPlayPick(); });
  $("playLine").addEventListener("click", () => { setPlay(PLAY_LINE); syncPlayPick(); });
  $("playExplain").addEventListener("click", () => openLine());
}
initPlayPick();

export function isInRound() {
  return ROUND_SCREENS.includes(screen);
}

export function onTagClick() {
  toggleLastAnswer();
}

const RENDERERS = {
  "s-home": renderHome,
  "s-intro": renderIntro,
  "s-count": renderCount,
  "s-hand": renderHand,
  "s-secret": renderSecret,
  "s-guess": renderGuess,
  "s-reveal": renderReveal
};

/* Tekent het huidige scherm opnieuw, bijvoorbeeld na een taalwissel. De spelstand blijft staan. */
export function rerender() {
  const answerOpen = !$("lastAnswer").hidden;
  RENDERERS[screen]();
  if (answerOpen) toggleLastAnswer();
}
