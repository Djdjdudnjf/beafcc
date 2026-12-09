import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { useTheme } from "@/hooks/useTheme";
import { Icon } from "@/components/ui/Icons";
import { primarySections, sections } from "@/lib/sections";

export function Navbar() {
  const { t, lang, toggleLang } = useI18n();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-[rgb(var(--surface))]/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center gap-3">
        {/* الشعار */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy-900 text-gold-400 shadow-glow dark:bg-navy-700">
            <Icon.Chart width={20} height={20} />
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-extrabold">{t("brand.name")}</span>
            <span className="text-[11px] text-muted">{t("brand.tagline")}</span>
          </span>
        </Link>

        {/* روابط سطح المكتب */}
        <nav className="mx-auto hidden items-center gap-1 lg:flex">
          {primarySections.map((s) => (
            <NavLink
              key={s.path}
              to={s.path}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-[rgb(var(--border))]/50 text-[rgb(var(--text))]"
                    : "text-muted hover:text-[rgb(var(--text))]"
                }`
              }
            >
              {t(s.labelKey)}
            </NavLink>
          ))}
        </nav>

        {/* أدوات اليمين */}
        <div className="ms-auto flex items-center gap-1.5 lg:ms-0">
          <button
            onClick={toggleLang}
            className="btn-ghost h-9 px-3 text-xs font-bold"
            aria-label="Switch language"
            title={lang === "ar" ? "English" : "العربية"}
          >
            {lang === "ar" ? "EN" : "ع"}
          </button>
          <button
            onClick={toggle}
            className="btn-ghost h-9 w-9 !px-0"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Icon.Sun width={18} /> : <Icon.Moon width={18} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="btn-ghost h-9 w-9 !px-0 lg:hidden"
            aria-label={t("nav.menu")}
            aria-expanded={open}
          >
            {open ? <Icon.Close width={20} /> : <Icon.Menu width={20} />}
          </button>
        </div>
      </div>

      {/* قائمة الجوال */}
      {open && (
        <div className="border-t bg-[rgb(var(--surface))] lg:hidden">
          <nav className="shell grid gap-1 py-3">
            {sections.map((s) => {
              const I = Icon[s.icon];
              const active = loc.pathname === s.path;
              return (
                <Link
                  key={s.path}
                  to={s.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                    active ? "bg-[rgb(var(--border))]/50" : "hover:bg-[rgb(var(--border))]/30"
                  }`}
                >
                  <I width={18} className="text-gold-500" />
                  {t(s.labelKey)}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
