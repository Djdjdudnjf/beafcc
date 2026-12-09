import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * تحميل كسول (lazy) للصفحات الثقيلة: لا تُحمّل إلا عند زيارتها،
 * فيبقى أول تحميل للموقع سريعاً. الرئيسية تبقى فورية لأنها أول ما يُفتح.
 */
const Academy = lazy(() => import("@/pages/Academy"));
const Lesson = lazy(() => import("@/pages/Lesson"));
const Quizzes = lazy(() => import("@/pages/Quizzes"));
const ProgressPage = lazy(() => import("@/pages/Progress"));
const Saudi = lazy(() => import("@/pages/Saudi"));
const US = lazy(() => import("@/pages/US"));
const Research = lazy(() => import("@/pages/Research"));
const CompanyDetail = lazy(() => import("@/pages/CompanyDetail"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Simulator = lazy(() => import("@/pages/Simulator"));
const Lab = lazy(() => import("@/pages/Lab"));
const Dictionary = lazy(() => import("@/pages/Dictionary"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function Loading() {
  return (
    <div className="shell grid min-h-[40vh] place-items-center py-20">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold-400 border-t-transparent" />
    </div>
  );
}

export default function App() {
  const { lang } = useI18n();
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="academy" element={<Academy />} />
          <Route path="academy/:id" element={<Lesson />} />
          <Route path="saudi" element={<Saudi />} />
          <Route path="us" element={<US />} />
          <Route path="research" element={<Research />} />
          <Route path="research/:id" element={<CompanyDetail />} />
          <Route path="simulator" element={<Simulator />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="lab" element={<Lab />} />
          <Route path="dictionary" element={<Dictionary />} />
          <Route path="quizzes" element={<Quizzes />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      {/* lang مستخدم لإجبار إعادة الرسم عند تبديل اللغة */}
      <span hidden>{lang}</span>
    </Suspense>
  );
}
