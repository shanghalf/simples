import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { species as englishSpecies } from '../data/species.ts';
import type { Species } from '../data/types.ts';
import { localise } from '../data/localise.ts';
import { en } from './en.ts';
import type { Strings } from './en.ts';
import { vi } from './vi.ts';

export type Lang = 'en' | 'vi';

export const languages: { code: Lang; short: string; name: string }[] = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'vi', short: 'VI', name: 'Tiếng Việt' },
];

const STORAGE_KEY = 'simples.lang';
const strings: Record<Lang, Strings> = { en, vi };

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
    if (stored === 'en' || stored === 'vi') return stored;
  } catch {
    // Storage unavailable: fall through to the browser's language.
  }
  return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en';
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
