import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { species as englishSpecies } from '../data/species.ts';
import type { Species } from '../data/types.ts';
import { localise } from '../data/localise.ts';
import { en } from './en.ts';
import type { Strings } from './en.ts';
import { vi } from './vi.ts';
import { fr } from './fr.ts';

export type Lang = 'en' | 'vi' | 'fr';

export const languages: { code: Lang; short: string; name: string }[] = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'fr', short: 'FR', name: 'Français' },
  { code: 'vi', short: 'VI', name: 'Tiếng Việt' },
];

const STORAGE_KEY = 'simples.lang';
const strings: Record<Lang, Strings> = { en, vi, fr };
const isLang = (code: string | null): code is Lang => languages.some((l) => l.code === code);

interface LangValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Strings;
  /** The collection with its text in the current language. */
  species: Species[];
  speciesBySlug: Map<string, Species>;
}

const LangContext = createContext<LangValue | null>(null);

function initialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // Storage unavailable: fall through to the browser's language.
  }
  // "fr-CA" and "fr" both give French; anything the site does not speak gives English.
  const browser = navigator.language.toLowerCase().split('-')[0];
  return isLang(browser) ? browser : 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // The choice simply will not be remembered.
    }
  }, [lang]);

  const value = useMemo<LangValue>(() => {
    const list = englishSpecies.map((s) => localise(s, lang));
    return {
      lang,
      setLang,
      t: strings[lang],
      species: list,
      speciesBySlug: new Map(list.map((s) => [s.slug, s])),
    };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangValue {
  const value = useContext(LangContext);
  if (!value) throw new Error('useLang must be used inside LangProvider');
  return value;
}
