import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { translations, type Lang, type TranslationKey } from "./translations";
import { storage } from "@/lib/storage";

/**
 * مزوّد اللغة: يخزّن اللغة الحالية، ويضبط اتجاه الصفحة (RTL/LTR)،
 * ويعطي كل المكوّنات دالّة t() للترجمة.
 */
type I18nValue = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
  /** يختار الحقل المناسب من كائن {ar, en} في بيانات المحتوى */
  tx: <T>(obj: { ar: T; en: T }) => T;
};

const I18nContext = createContext<I18nValue | null>(null);

const DEFAULT_LANG: Lang = "ar";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(
    () => storage.get<Lang>("lang", DEFAULT_LANG),
  );

  // عند تغيّر اللغة: نحدّث سمات <html> (lang + dir) ونحفظ الاختيار.
  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    storage.set("lang", lang);
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(
    () => setLangState((p) => (p === "ar" ? "en" : "ar")),
    [],
  );

  const t = useCallback(
    (key: TranslationKey) => translations[key]?.[lang] ?? String(key),
    [lang],
  );

  const tx = useCallback(
    <T,>(obj: { ar: T; en: T }) => obj[lang],
    [lang],
  );

  const value = useMemo<I18nValue>(
    () => ({ lang, dir: lang === "ar" ? "rtl" : "ltr", setLang, toggleLang, t, tx }),
    [lang, setLang, toggleLang, t, tx],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
