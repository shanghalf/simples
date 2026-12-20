/**
 * Shops used for the "Where to buy" searches. Each link opens a search on the
 * shop for "<common name> <form>", so nothing here points at a specific product.
 *
 * To send people to a product you have chosen (or an affiliate link), add
 * `shopLinks` to the species in species.ts. Those are listed first.
 *
 * Swap the domains below for your own country's storefronts as needed. The
 * Vietnamese version of the site uses `vietnamShops` instead, and the French
 * one `franceShops`.
 */

export type ProductType = 'herb' | 'supplement' | 'living' | 'fresh';

export interface Shop {
  name: string;
  sells: ProductType[];
  searchUrl: (query: string) => string;
}

export const shops: Shop[] = [
  {
    name: 'Etsy',
    sells: ['herb', 'living'],
    searchUrl: (q) => `https://www.etsy.com/search?q=${encodeURIComponent(q)}`,
  },
  {
    name: 'eBay',
    sells: ['herb', 'supplement', 'living'],
    searchUrl: (q) => `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(q)}`,
  },
  {
    name: 'Amazon',
    sells: ['herb', 'supplement', 'living'],
    searchUrl: (q) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}`,
  },
  {
    name: 'iHerb',
    sells: ['supplement'],
    searchUrl: (q) => `https://www.iherb.com/search?kw=${encodeURIComponent(q)}`,
  },
];

/** Shown instead when the Vietnamese version is on. */
export const vietnamShops: Shop[] = [
  {
    name: 'Shopee',
    sells: ['herb', 'supplement', 'living'],
    searchUrl: (q) => `https://shopee.vn/search?keyword=${encodeURIComponent(q)}`,
  },
  {
    name: 'Lazada',
    sells: ['herb', 'supplement', 'living'],
    searchUrl: (q) => `https://www.lazada.vn/catalog/?q=${encodeURIComponent(q)}`,
  },
  {
    name: 'Tiki',
    sells: ['herb', 'supplement'],
    searchUrl: (q) => `https://tiki.vn/search?q=${encodeURIComponent(q)}`,
  },
];

/** Shown instead when the French version is on: the same shops, on their French storefronts. */
export const franceShops: Shop[] = [
  {
    name: 'Etsy',
    sells: ['herb', 'living'],
    searchUrl: (q) => `https://www.etsy.com/fr/search?q=${encodeURIComponent(q)}`,
  },
  {
    name: 'eBay',
    sells: ['herb', 'supplement', 'living'],
    searchUrl: (q) => `https://www.ebay.fr/sch/i.html?_nkw=${encodeURIComponent(q)}`,
  },
  {
    name: 'Amazon',
    sells: ['herb', 'supplement', 'living'],
    searchUrl: (q) => `https://www.amazon.fr/s?k=${encodeURIComponent(q)}`,
  },
  {
    name: 'iHerb',
    sells: ['supplement'],
    searchUrl: (q) => `https://fr.iherb.com/search?kw=${encodeURIComponent(q)}`,
  },
];

const shopsByLang: Record<string, Shop[]> = { vi: vietnamShops, fr: franceShops };

/** Works on the English wording of a form, whatever language is showing. */
export function productType(form: string): ProductType {
  const f = form.toLowerCase();
  if (/seed|plant|bulb|spawn|grow kit/.test(f)) return 'living';
  if (/capsule|tablet|extract|tincture|ointment|syrup|oil/.test(f)) return 'supplement';
  if (/^fresh/.test(f)) return 'fresh';
  return 'herb';
}

export const shopsFor = (englishForm: string, lang = 'en'): Shop[] => {
  const type = productType(englishForm);
  return (shopsByLang[lang] ?? shops).filter((s) => s.sells.includes(type));
};

/** What to type into the shop: the name, then the form unless it already says the name. */
export const shopQuery = (name: string, form: string): string =>
  (form.toLowerCase().includes(name.toLowerCase()) ? form : `${name} ${form}`)
    // Shops search on the apostrophe of the keyboard, not on the typographic one of the text.
    .replace(/’/g, "'");
