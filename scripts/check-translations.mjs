// Checks that every translated species lines up with its English entry:
// same species, and lists of the same length in the same order.
// Run with: npm run check-translations
import { species } from '../src/data/species.ts';
import { viText } from '../src/data/vi/index.ts';
import { frText } from '../src/data/fr/index.ts';

const translations = { vi: viText, fr: frText };
const problems = [];

for (const [lang, texts] of Object.entries(translations)) {
  const slugs = new Set(species.map((s) => s.slug));
  for (const slug of Object.keys(texts)) {
    if (!slugs.has(slug)) problems.push(`${lang}: "${slug}" is not a species`);
  }
  for (const s of species) {
    const t = texts[s.slug];
    if (!t) {
      problems.push(`${lang}: ${s.slug} has no translation`);
      continue;
    }
    const pairs = [
      ['medicinalUses', s.medicinalUses, t.medicinalUses],
      ['compounds', s.compounds, t.compounds],
      ['lookalikes', s.lookalikes, t.lookalikes],
      ['partsUsed', s.partsUsed, t.partsUsed],
      ['identification', s.identification, t.identification],
      ['safety.avoidIf', s.safety.avoidIf, t.safety.avoidIf],
      ['safety.interactions', s.safety.interactions, t.safety.interactions],
      ['buy', s.buy, t.buy],
    ];
    for (const [name, english, translated] of pairs) {
      if (english.length !== translated.length) {
        problems.push(
          `${lang}: ${s.slug} ${name} has ${translated.length} entries, English has ${english.length}`,
        );
      }
    }
    if (Boolean(s.food) !== Boolean(t.food)) {
      problems.push(`${lang}: ${s.slug} food is ${t.food ? 'present' : 'missing'}, unlike English`);
    }
    if (Boolean(s.safety.note) !== Boolean(t.safety.note)) {
      problems.push(`${lang}: ${s.slug} safety.note is ${t.safety.note ? 'present' : 'missing'}, unlike English`);
    }
    if (t.commonNames.length === 0) problems.push(`${lang}: ${s.slug} has no common name`);
    if (new Set(t.buy).size !== t.buy.length) problems.push(`${lang}: ${s.slug} repeats a buy form`);
  }
  console.log(`${lang}: ${Object.keys(texts).length} of ${species.length} species translated`);
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Every translation lines up with its English entry.');
