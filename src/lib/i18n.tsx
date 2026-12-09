import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "id";

/** A piece of copy in both languages. Technical names (GTM, GA4, CAPI) stay English in both. */
export type L = { en: string; id: string };

/** Copy that is the same in both languages can be a plain string. */
export type Text = string | L;

const STORAGE_KEY = "hf-lang";

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

// EN is the default and what gets prerendered. A saved choice is applied after
// hydration, so server HTML and the first client render always match.
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode or storage disabled: the choice just won't persist.
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Returns a translator for the current language: `t({ en, id })` or `t("same in both")`. */
export function useT() {
  const { lang } = useLang();
  return useCallback((text: Text) => (typeof text === "string" ? text : text[lang]), [lang]);
}
