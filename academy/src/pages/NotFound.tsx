import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="shell grid min-h-[50vh] place-items-center py-20 text-center">
      <div>
        <p className="num font-display text-6xl font-extrabold text-gold-400">404</p>
        <h1 className="mt-4 text-xl font-bold">{t("common.notFound")}</h1>
        <Link to="/" className="btn-primary mt-6">
          {t("common.backHome")}
        </Link>
      </div>
    </div>
  );
}
