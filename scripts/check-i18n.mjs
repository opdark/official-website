// Checks that every language file has exactly the same keys and list lengths
// as English. Run with: npm run check:i18n  (Node 22.18+ reads the .ts files directly)
import { en } from '../src/i18n/en.ts';
import { fr } from '../src/i18n/fr.ts';

const langs = { fr };
let problems = 0;

function walk(a, b, path, lang) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return report(`${path} should be a list`, lang);
    if (a.length !== b.length) report(`${path} has ${b.length} items, English has ${a.length}`, lang);
    a.forEach((v, i) => b[i] !== undefined && walk(v, b[i], `${path}[${i}]`, lang));
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return report(`${path} should be an object`, lang);
    for (const k of Object.keys(a)) {
      if (!(k in b)) report(`${path}.${k} is missing`, lang);
      else walk(a[k], b[k], `${path}.${k}`, lang);
    }
    for (const k of Object.keys(b)) if (!(k in a)) report(`${path}.${k} is not in English`, lang);
  } else if (typeof a === 'string') {
    if (typeof b !== 'string') report(`${path} should be text`, lang);
    else if (a.trim() && !b.trim()) report(`${path} is empty`, lang);
    const ph = (s) => (s.match(/\{\w+\}/g) || []).sort().join(',');
    if (typeof b === 'string' && ph(a) !== ph(b)) report(`${path} placeholders differ (${ph(a)} vs ${ph(b)})`, lang);
  }
}
function report(msg, lang) {
  problems++;
  console.error(`[${lang}] ${msg}`);
}

for (const [lang, dict] of Object.entries(langs)) walk(en, dict, 'root', lang);
if (problems) {
  console.error(`\n${problems} problem(s) found.`);
  process.exit(1);
}
console.log(`OK: ${Object.keys(langs).join(', ')} match English.`);
