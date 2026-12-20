# Simples

A reference site for medicinal plants and mushrooms: what each is used for (as medicine and as
food), what is in it, how good the evidence is, where it grows, what it can be confused with,
and where to buy it. In English, French and Vietnamese.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5183. `npm run build` makes the production site in `dist/`.
It needs Node 22.18 or later, because the scripts import the TypeScript data files directly.

Open the site through the dev server, not by double-clicking `index.html`: opened as a file, the
page stays blank.

`package-lock.json` points at the public npm registry. On a machine that must go through another
registry, put a `.npmrc` with `registry=…` in this folder; it is ignored by git, and npm swaps
the host for you.

## Online

A push to `main` puts the site online at https://simples.girafe.live two to three minutes later:
GitHub builds it (Actions > Publish the site) and the server fetches the build by itself. How that
works, and how to install it on a server: `deploy/README.md`.

## Where things live

| What | File |
| --- | --- |
| The species: uses, compounds, range, lookalikes, safety, forms sold | `src/data/species.ts`, and `src/data/species-asia.ts` for the South-East Asian ones |
| Interface text, English, French and Vietnamese | `src/i18n/en.ts`, `src/i18n/fr.ts`, `src/i18n/vi.ts`, and `src/pages/About.tsx` for that page |
| French and Vietnamese text of each species | `src/data/fr/species-a.ts` to `species-d.ts`, and the same in `src/data/vi/` |
| Shops and how a form maps to a shop search (the French storefronts in French; Shopee, Lazada and Tiki in Vietnamese) | `src/data/shops.ts` |
| Your own photos | `src/data/local-photos.ts` and `public/photos/<slug>/` |
| Fetched photos, taxon ids and compound formulas | `src/data/reference.json` (generated) |
| Colours, type and layout | `src/styles.css` |

## Add a species

1. Add an entry to `src/data/species.ts` (or `species-asia.ts`). Copy an existing one; TypeScript flags anything missing.
2. Run `npm run fetch-data`. It looks up the Latin name on iNaturalist and GBIF, the compounds on
   PubChem, and rewrites `src/data/reference.json`. Only species and compound names are sent.
3. Add its French and its Vietnamese text under the same slug in one of the `src/data/fr/` and
   `src/data/vi/` files, with every list in the same order as the English one, then run
   `npm run check-translations`. A species without a translation shows in English.

## Languages

The EN / FR / VI switch in the header changes the interface, the species text, the name shown
first and the shops. The choice is kept in the browser; a first visit follows the browser's
language. Search finds a species by its name in any of the languages, with or without accents
("rau ma", "millepertuis perfore").

To add a language: copy `src/i18n/fr.ts`, add it to `Lang`, `languages` and `strings` in
`src/i18n/index.tsx`, add its species text to `texts` in `src/data/localise.ts` and to
`scripts/check-translations.mjs`, add its About text in `src/pages/About.tsx`, and, if it has its
own shops, add them to `shopsByLang` in `src/data/shops.ts`.

In the French files the space before `:` `;` `?` `!` and inside « » is a no-break space, so that
no line starts with a lone colon. In `src/i18n/fr.ts` and `About.tsx` it is written `\u00a0`; in
`src/data/fr/` it is typed as the character itself.

The French and the Vietnamese were machine-written. Plant names in particular need a native
reader: several European species have no settled Vietnamese name, several Asian ones have no
settled French name, and some Vietnamese lookalikes are left in English.

## Still to decide

`/finder-options` shows three candidate designs for the finder on the home page. Once one is
chosen, apply it in `src/pages/Home.tsx` and delete `src/pages/FinderOptions.tsx`,
`src/pages/finder-options.css` and the route in `src/App.tsx`.

## Use your own photos

Put files in `public/photos/<slug>/` and list them in `src/data/local-photos.ts`. A species with
local photos shows only those; the others keep their iNaturalist photos until you replace them.
The fetched photos are all CC0, CC BY or CC BY-SA, and each is credited where it appears and on
the About page.

## Add a real shop link

Each species page builds shop *searches* from the forms in its `buy` list. To point at a specific
product or supplier, add `shopLinks: [{ label, url }]` to the species; they are listed first.

## Live data

- Records near the reader and the season chart: iNaturalist API, called from the browser.
- World range map: GBIF density tiles over an OpenStreetMap base map.
- Structure drawings: PubChem.
- Place search: Open-Meteo geocoding.

The reader's position is rounded to about 1 km before it is sent, and is kept only in their
browser. Before putting this online for real traffic, swap the OpenStreetMap tile URL in
`src/components/RangeMap.tsx` for a tile provider whose terms cover your use.

## Before publishing

The medicinal content is a reference-level summary written for this site. Have a qualified
herbalist or pharmacist review it, and keep the disclaimer in the footer.
