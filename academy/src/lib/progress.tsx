import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { storage } from "./storage";

/**
 * مخزن التقدّم المركزي.
 * يحفظ: الدروس المكتملة، نتائج الاختبارات، الدروس المحفوظة، الملاحظات،
 * وسلسلة التعلّم (streak). كل شيء يُحفظ تلقائياً في المتصفح.
 */
export type QuizResult = {
  quizId: string;
  score: number; // عدد الإجابات الصحيحة
  total: number; // عدد الأسئلة
  at: number; // طابع زمني
};

type ProgressState = {
  completedLessons: string[];
  savedLessons: string[];
  quizResults: QuizResult[];
  notes: Record<string, string>; // lessonId -> نص الملاحظة
  streak: { count: number; lastDay: string };
  firstVisit: number;
};

const DEFAULT: ProgressState = {
  completedLessons: [],
  savedLessons: [],
  quizResults: [],
  notes: {},
  streak: { count: 0, lastDay: "" },
  firstVisit: Date.now(),
};

const STORAGE_KEY = "progress";

function todayKey() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

function dayDiff(a: string, b: string) {
  const da = new Date(a + "T00:00:00").getTime();
  const db = new Date(b + "T00:00:00").getTime();
  return Math.round((db - da) / 86400000);
}

type ProgressApi = ProgressState & {
  isLessonDone: (id: string) => boolean;
  toggleLesson: (id: string) => void;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  recordQuiz: (r: Omit<QuizResult, "at">) => void;
  bestQuiz: (quizId: string) => QuizResult | undefined;
  setNote: (lessonId: string, text: string) => void;
  resetAll: () => void;
};

const Ctx = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() =>
    storage.get<ProgressState>(STORAGE_KEY, DEFAULT),
  );

  // أي تغيير في الحالة يُحفظ فوراً.
  useEffect(() => {
    storage.set(STORAGE_KEY, state);
  }, [state]);

  // تحديث سلسلة التعلّم عند أول فتح في اليوم.
  useEffect(() => {
    setState((prev) => {
      const today = todayKey();
      if (prev.streak.lastDay === today) return prev;
      const diff = prev.streak.lastDay ? dayDiff(prev.streak.lastDay, today) : 1;
      const count = diff === 1 ? prev.streak.count + 1 : 1;
      return { ...prev, streak: { count, lastDay: today } };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isLessonDone = useCallback(
    (id: string) => state.completedLessons.includes(id),
    [state.completedLessons],
  );

  const toggleLesson = useCallback((id: string) => {
    setState((p) => ({
      ...p,
      completedLessons: p.completedLessons.includes(id)
        ? p.completedLessons.filter((x) => x !== id)
        : [...p.completedLessons, id],
    }));
  }, []);

  const isSaved = useCallback(
    (id: string) => state.savedLessons.includes(id),
    [state.savedLessons],
  );

  const toggleSaved = useCallback((id: string) => {
    setState((p) => ({
      ...p,
      savedLessons: p.savedLessons.includes(id)
        ? p.savedLessons.filter((x) => x !== id)
        : [...p.savedLessons, id],
    }));
  }, []);

  const recordQuiz = useCallback((r: Omit<QuizResult, "at">) => {
    setState((p) => ({
      ...p,
      quizResults: [...p.quizResults, { ...r, at: Date.now() }],
    }));
  }, []);

  const bestQuiz = useCallback(
    (quizId: string) =>
      state.quizResults
        .filter((r) => r.quizId === quizId)
        .sort((a, b) => b.score / b.total - a.score / a.total)[0],
    [state.quizResults],
  );

  const setNote = useCallback((lessonId: string, text: string) => {
    setState((p) => ({ ...p, notes: { ...p.notes, [lessonId]: text } }));
  }, []);

  const resetAll = useCallback(() => {
    setState({ ...DEFAULT, firstVisit: Date.now(), streak: { count: 1, lastDay: todayKey() } });
  }, []);

  const value = useMemo<ProgressApi>(
    () => ({
      ...state,
      isLessonDone,
      toggleLesson,
      isSaved,
      toggleSaved,
      recordQuiz,
      bestQuiz,
      setNote,
      resetAll,
    }),
    [state, isLessonDone, toggleLesson, isSaved, toggleSaved, recordQuiz, bestQuiz, setNote, resetAll],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
