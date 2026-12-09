import { useCallback, useEffect, useState } from "react";
import { storage } from "@/lib/storage";

export type Theme = "light" | "dark";

/**
 * يدير الوضع الفاتح/الداكن.
 * يبدأ من اختيار المستخدم المحفوظ، وإلا من تفضيل نظام التشغيل.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = storage.get<Theme | null>("theme", null);
    if (saved) return saved;
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    storage.set("theme", theme);
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((p) => (p === "dark" ? "light" : "dark")),
    [],
  );

  return { theme, setTheme, toggle };
}
