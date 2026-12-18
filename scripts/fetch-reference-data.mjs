// Looks up every species and compound in src/data/species.ts against public
// reference services and writes src/data/reference.json:
//   iNaturalist  taxon id + openly licensed photos (with credit and licence)
//   GBIF         taxon key, for the world range map tiles
//   PubChem      compound id, formula and weight, for structure drawings
//
// Run with: npm run fetch-data
// Only species and compound names are sent. Re-run after adding entries.

import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { species } from '../src/data/species.ts';

const OUT = fileURLToPath(new URL('../src/data/reference.json', import.meta.url));
const HEADERS = { 'User-Agent': 'simples-reference-build/0.1', Accept: 'application/json' };
const PHOTOS_PER_SPECIES = 5;

// Only licences that allow cropping and use on a site with shop links.
// Non-commercial (nc) and no-derivatives (nd) photos are left out.
const LICENCE_OK = ['cc0', 'cc-by', 'cc-by-sa'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return res.json();
    if (res.status === 404) return null;
    await sleep(1500 * (attempt + 1));
  }
  throw new Error(`Failed after retries: ${url}`);
}

const sameName = (a, b) =>
  a.toLowerCase().replace(/×/g, 'x').replace(/\s+/g, ' ').trim() ===
  b.toLowerCase().replace(/×/g, 'x').replace(/\s+/g, ' ').trim();

async function inatTaxon(latin) {
  const search = await getJson(
    `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(latin)}&per_page=10&is_active=true&rank=species,hybrid`,
  );
  const hit = search?.results?.find((t) => sameName(t.name, latin)) ?? search?.results?.[0];
  if (!hit) return null;
  await sleep(1100);
  const detail = await getJson(`https://api.inaturalist.org/v1/taxa/${hit.id}`);
  const taxon = detail?.results?.[0] ?? hit;

  const photos = (taxon.taxon_photos ?? [])
    .map((tp) => tp.photo)
    .filter((p) => p && LICENCE_OK.includes(p.license_code) && p.medium_url)
    .slice(0, PHOTOS_PER_SPECIES)
    .map((p) => ({
      medium: p.medium_url,
      large: p.large_url ?? p.medium_url,
      width: p.original_dimensions?.width ?? null,
      height: p.original_dimensions?.height ?? null,
      credit: p.attribution,
      licence: p.license_code,
      source: `https://www.inaturalist.org/photos/${p.id}`,
    }));

  // Top up from the best-rated openly licensed observations when the taxon
  // page has too few usable photos.
  if (photos.length < PHOTOS_PER_SPECIES) {
    await sleep(1100);
    const obs = await getJson(
      `https://api.inaturalist.org/v1/observations?taxon_id=${taxon.id}&photos=true&quality_grade=research&photo_license=cc0,cc-by,cc-by-sa&order_by=votes&per_page=20`,
    );
    for (const o of obs?.results ?? []) {
      const p = o.photos?.[0];
      if (!p?.url || photos.length >= PHOTOS_PER_SPECIES) continue;
      if (photos.some((x) => x.source.endsWith(`/${p.id}`))) continue;
      photos.push({
        medium: p.url.replace('/square.', '/medium.'),
        large: p.url.replace('/square.', '/large.'),
        width: p.original_dimensions?.width ?? null,
        height: p.original_dimensions?.height ?? null,
        credit: p.attribution,
        licence: p.license_code,
        source: `https://www.inaturalist.org/photos/${p.id}`,
      });
    }
  }

  return {
    inatId: taxon.id,
    inatName: taxon.name,
    observations: taxon.observations_count ?? null,
    wikipedia: taxon.wikipedia_url ?? null,
    photos,
  };
}

async function gbifKey(latin) {
  const match = await getJson(
    `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(latin)}`,
  );
  return match?.usageKey ?? null;
}

async function pubchem(name) {
  const data = await getJson(
    `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(
      name,
    )}/property/MolecularFormula,MolecularWeight/JSON`,
  );
  const prop = data?.PropertyTable?.Properties?.[0];
  if (!prop) return null;
  return { cid: prop.CID, formula: prop.MolecularFormula, weight: Number(prop.MolecularWeight) };
}

let previous = { taxa: {}, compounds: {} };
try {
  previous = JSON.parse(await readFile(OUT, 'utf8'));
} catch {
  // First run.
}

const taxa = {};
for (const s of species) {
  process.stdout.write(`${s.latin} … `);
  try {
    const inat = await inatTaxon(s.latin);
    const gbif = await gbifKey(s.latin);
    taxa[s.slug] = { ...inat, gbifKey: gbif };
    console.log(inat ? `iNat ${inat.inatId}, ${inat.photos.length} photos, GBIF ${gbif}` : 'not found');
  } catch (err) {
    console.log(`failed (${err.message}), keeping previous`);
    if (previous.taxa[s.slug]) taxa[s.slug] = previous.taxa[s.slug];
  }
  await sleep(1100);
}

const compounds = {};
const names = [...new Set(species.flatMap((s) => s.compounds.map((c) => c.pubchemName)).filter(Boolean))];
for (const name of names) {
  process.stdout.write(`${name} … `);
  try {
    const hit = await pubchem(name);
    if (hit) compounds[name] = hit;
    console.log(hit ? `CID ${hit.cid} ${hit.formula}` : 'NOT FOUND');
  } catch (err) {
    console.log(`failed (${err.message}), keeping previous`);
    if (previous.compounds[name]) compounds[name] = previous.compounds[name];
  }
  await sleep(250);
}

await writeFile(OUT, JSON.stringify({ fetchedAt: new Date().toISOString().slice(0, 10), taxa, compounds }, null, 2));
console.log(`\nWrote ${OUT}`);
