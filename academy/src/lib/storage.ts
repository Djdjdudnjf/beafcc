/**
 * طبقة التخزين الدائم.
 * تلفّ localStorage بغلاف آمن: لو فشلت القراءة/الكتابة (مثلاً في وضع التصفّح الخفي)
 * يرجع القيمة الافتراضية بدل ما ينهار الموقع.
 *
 * كل مفاتيحنا تبدأ بـ "ia:" (investing academy) حتى لا تتصادم مع أي موقع آخر.
 */
const PREFIX = "ia:";

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw === null) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* نتجاهل الفشل بصمت — التخزين كمالي وليس شرطاً لعمل الموقع */
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(PREFIX + key);
    } catch {
      /* تجاهل */
    }
  },

  /** مسح كل بيانات المنصة فقط (لا نلمس مفاتيح المواقع الأخرى) */
  clearAll(): void {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      /* تجاهل */
    }
  },
};
