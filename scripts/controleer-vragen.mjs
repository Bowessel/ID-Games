/* Controleert of de vragenlijsten van elke editie in alle zeven talen dezelfde nummers hebben.
   Gebruik:  node scripts/controleer-vragen.mjs          alleen de afwijkingen
             node scripts/controleer-vragen.mjs --alles  alle nummers naast elkaar
   Meldt per editie welk nummer ergens ontbreekt of dubbel staat, en of "aantal" klopt.
   Een nummer dat in een vertaling ontbreekt, toont het spel in het Nederlands.
   Gaten in de nummering zijn goed, zolang ze in alle zeven bestanden hetzelfde zijn. */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EDITIES = ["classic", "spicy", "work", "goofy"];
const TALEN = ["nl", "en", "de", "es", "fr", "it", "pt"];
const args = process.argv.slice(2);
const alles = args.includes("--alles");
const map = args.find((a) => !a.startsWith("--"))
  ?? join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "data");

let fouten = 0;
for (const editie of EDITIES) {
  const teller = {};   /* taal → Map(nr → hoe vaak het nummer in dat bestand staat) */
  const meldingen = [];
  for (const taal of TALEN) {
    const naam = `id-games-${editie}${taal === "nl" ? "" : "." + taal}.json`;
    teller[taal] = new Map();
    try {
      const data = JSON.parse(readFileSync(join(map, naam), "utf8"));
      for (const { nr } of data.vragen) teller[taal].set(nr, (teller[taal].get(nr) ?? 0) + 1);
      if (data.aantal !== data.vragen.length) {
        meldingen.push(`${naam}: "aantal" is ${data.aantal}, maar er staan ${data.vragen.length} vragen in`);
      }
    } catch (err) {
      meldingen.push(`${naam}: niet te lezen (${err.message})`);
    }
  }

  const nummers = [...new Set(TALEN.flatMap((t) => [...teller[t].keys()]))].sort((a, b) => a - b);
  const afwijkend = nummers.filter((nr) => TALEN.some((t) => teller[t].get(nr) !== 1));
  for (const nr of afwijkend) {
    const mist = TALEN.filter((t) => !teller[t].has(nr));
    const dubbel = TALEN.filter((t) => teller[t].get(nr) > 1);
    if (mist.length) meldingen.push(`nr ${nr} ontbreekt in: ${mist.join(", ")}`);
    if (dubbel.length) meldingen.push(`nr ${nr} staat dubbel in: ${dubbel.join(", ")}`);
  }
  const gaten = [];
  for (let nr = 1; nr < (nummers.at(-1) ?? 0); nr++) if (!nummers.includes(nr)) gaten.push(nr);

  console.log(`\n${editie.toUpperCase()}`);
  console.log("  aantal     " + TALEN.map((t) => `${t} ${[...teller[t].values()].reduce((a, b) => a + b, 0)}`).join("   "));
  console.log(`  hoogste nr ${nummers.at(-1) ?? "-"}, in alle talen vervallen: ${gaten.join(", ") || "geen"}`);
  const rijen = alles ? nummers : afwijkend;
  if (rijen.length) {
    console.log("    nr  " + TALEN.join("  "));
    for (const nr of rijen) {
      const cel = (n) => (n === undefined ? "--" : n > 1 ? `${n}x` : " .");
      console.log(`  ${String(nr).padStart(4)}  ` + TALEN.map((t) => cel(teller[t].get(nr))).join("  "));
    }
  }
  if (meldingen.length) meldingen.forEach((m) => console.log(`  FOUT  ${m}`));
  else console.log("  OK    alle nummers staan precies één keer in alle zeven bestanden");
  fouten += meldingen.length;
}
console.log(fouten ? `\n${fouten} probleem/problemen gevonden.` : "\nAlles klopt.");
process.exitCode = fouten ? 1 : 0;
