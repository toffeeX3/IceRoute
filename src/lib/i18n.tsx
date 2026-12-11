import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "id" | "en";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (id: string, en: string) => string };

const LangContext = createContext<Ctx>({ lang: "id", setLang: () => {}, t: (id) => id });

const KEY = "iceroute-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  // Server and first client render are always Indonesian; the saved choice applies after mount
  // so the markup matches during hydration.
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "en" || saved === "id") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(KEY, l);
  }, []);

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: (id, en) => (lang === "en" ? en : id) }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
