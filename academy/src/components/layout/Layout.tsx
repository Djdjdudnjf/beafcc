import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useI18n } from "@/i18n/I18nProvider";
import { Icon } from "@/components/ui/Icons";

/** الشريط التحذيري التعليمي: ظاهر في كل الصفحات. */
function DisclaimerBar() {
  const { t } = useI18n();
  return (
    <div className="bg-navy-950 text-ink-100">
      <div className="shell flex items-center justify-center gap-2 py-1.5 text-center text-[11px] sm:text-xs">
        <Icon.Shield width={14} className="shrink-0 text-gold-400" />
        <span>{t("disclaimer.short")}</span>
      </div>
    </div>
  );
}

export function Layout() {
  const loc = useLocation();
  // عند الانتقال لصفحة جديدة نعود لأعلى الصفحة.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <DisclaimerBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
