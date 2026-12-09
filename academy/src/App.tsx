import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Academy from "@/pages/Academy";
import Lesson from "@/pages/Lesson";
import Quizzes from "@/pages/Quizzes";
import ProgressPage from "@/pages/Progress";
import Placeholder from "@/pages/Placeholder";
import NotFound from "@/pages/NotFound";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * خريطة المسارات.
 * الأقسام غير المكتملة تُعرض مؤقتاً عبر Placeholder، ونستبدلها تباعاً.
 */
export default function App() {
  const { t } = useI18n();
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="academy" element={<Academy />} />
        <Route path="academy/:id" element={<Lesson />} />
        <Route path="saudi" element={<Placeholder title={t("nav.saudi")} />} />
        <Route path="us" element={<Placeholder title={t("nav.us")} />} />
        <Route path="research" element={<Placeholder title={t("nav.research")} />} />
        <Route path="simulator" element={<Placeholder title={t("nav.simulator")} />} />
        <Route path="dashboard" element={<Placeholder title={t("nav.dashboard")} />} />
        <Route path="lab" element={<Placeholder title={t("nav.lab")} />} />
        <Route path="dictionary" element={<Placeholder title={t("nav.dictionary")} />} />
        <Route path="quizzes" element={<Quizzes />} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
