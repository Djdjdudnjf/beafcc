import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { Icon } from "@/components/ui/Icons";
import { sections } from "@/lib/sections";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 border-t bg-[rgb(var(--surface-raised))]">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy-900 text-gold-400 dark:bg-navy-700">
              <Icon.Chart width={20} />
            </span>
            <span className="font-display font-extrabold">{t("brand.name")}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">{t("footer.aboutText")}</p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold">{t("home.sections.title")}</h4>
          <ul className="grid gap-2 text-sm text-muted">
            {sections.slice(0, 6).map((s) => (
              <li key={s.path}>
                <Link to={s.path} className="link-underline hover:text-[rgb(var(--text))]">
                  {t(s.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold">
            <Icon.Shield width={16} className="text-gold-500" />
            {t("footer.safety")}
          </h4>
          <p className="text-sm leading-7 text-muted">{t("disclaimer.short")}</p>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {t("brand.name")} — {t("footer.rights")}
      </div>
    </footer>
  );
}
