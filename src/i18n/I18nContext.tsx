import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { en, type TranslationKey, type Translations } from './en';
import { ptBR } from './pt-BR';

export type Locale = 'en' | 'pt-BR';

const STORAGE_KEY = 'food-recsys-lab.locale';

const DICTIONARIES: Record<Locale, Translations> = {
  en,
  'pt-BR': ptBR,
};

function readInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt-BR') {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted environments.
  }
  return 'en';
}

function resolveKey(dictionary: Translations, key: TranslationKey): string {
  const parts = key.split('.');
  let current: unknown = dictionary;
  for (const part of parts) {
    if (typeof current === 'object' && current !== null && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  return typeof current === 'string' ? current : key;
}

export interface I18nContextValue {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export interface I18nProviderProps {
  children: ReactNode;
  initialLocale?: Locale;
}

export function I18nProvider({ children, initialLocale }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => initialLocale ?? readInitialLocale());

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>): string => {
      const template = resolveKey(DICTIONARIES[locale], key);
      if (!params) {
        return template;
      }
      return template.replace(/\{\{(\w+)\}\}/g, (_, paramName: string) => {
        const value = params[paramName];
        return value === undefined ? `{{${paramName}}}` : String(value);
      });
    },
    [locale],
  );

  const value = useMemo<I18nContextValue>(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTranslation(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
