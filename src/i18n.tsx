import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Lang } from './copy/types.ts';

const STORAGE_KEY = 'emoji-quiz-landing-lang';

interface I18n {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const I18nContext = createContext<I18n | null>(null);

const isLang = (value: string | null): value is Lang => value === 'en' || value === 'fr';

// ?lang= (sent by the app), then the saved choice, then the browser language:
// French for any French browser language, English for everything else.
const detectLang = (): Lang => {
  const requested = new URLSearchParams(window.location.search).get('lang');
  try {
    if (isLang(requested)) {
      localStorage.setItem(STORAGE_KEY, requested);
      return requested;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // Storage can be blocked; the parameter still applies to this page.
    if (isLang(requested)) return requested;
  }
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

// Left in the URL, ?lang= would override a later choice on reload.
const dropLangParam = () => {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('lang')) return;
  url.searchParams.delete('lang');
  window.history.replaceState(window.history.state, '', url);
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    dropLangParam();
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not persisted; the choice still applies until the page is closed.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = (): I18n => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
};
