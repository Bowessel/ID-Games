/* 18+-check voor de Spicy-editie. Eén keer bevestigen per sessie (tabblad): een nieuwe
   avond of een andere groep krijgt de vraag opnieuw. */
const KEY = "idgame-age-ok";
const $ = (id) => document.getElementById(id);

function confirmed() {
  try { return sessionStorage.getItem(KEY) === "yes"; } catch { return false; }
}

/* Geeft true als iedereen 18+ is (of dat eerder deze sessie al bevestigd is) */
export function confirmAge() {
  if (confirmed()) return Promise.resolve(true);
  const overlay = $("ageGate");
  const yes = $("ageConfirm");
  const no = $("ageCancel");
  const returnFocus = document.activeElement;
  return new Promise((resolve) => {
    const finish = (ok) => {
      overlay.hidden = true;
      yes.removeEventListener("click", onYes);
      no.removeEventListener("click", onNo);
      overlay.removeEventListener("click", onOutside);
      document.removeEventListener("keydown", onKey);
      if (ok) {
        try { sessionStorage.setItem(KEY, "yes"); } catch { /* alleen nu */ }
      } else if (returnFocus && document.contains(returnFocus)) {
        returnFocus.focus();
      }
      resolve(ok);
    };
    const onYes = () => finish(true);
    const onNo = () => finish(false);
    const onOutside = (e) => { if (e.target === overlay) finish(false); };
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); finish(false); return; }
      if (e.key === "Tab") {   /* focus binnen de vraag houden */
        e.preventDefault();
        (document.activeElement === yes ? no : yes).focus();
      }
    };
    yes.addEventListener("click", onYes);
    no.addEventListener("click", onNo);
    overlay.addEventListener("click", onOutside);
    document.addEventListener("keydown", onKey);
    overlay.hidden = false;
    yes.focus();
  });
}
