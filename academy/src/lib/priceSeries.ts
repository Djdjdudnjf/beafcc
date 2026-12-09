/**
 * مولّد سلسلة أسعار «توضيحية» بشكل حتمي (نفس البذرة = نفس الناتج دائماً).
 * ⚠️ هذه ليست أسعاراً حقيقية ولا لحظية — بيانات تعليمية لتجربة الرسوم فقط.
 */
export type Candle = { time: string; open: number; high: number; low: number; close: number };

/** مولّد أرقام شبه عشوائية حتمي (mulberry32). */
function seeded(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * يولّد شموعاً يومية تنتهي عند السعر الحالي تقريباً.
 * days: عدد الأيام، endPrice: السعر الأخير التقريبي.
 */
export function generateCandles(seedKey: string, days: number, endPrice: number): Candle[] {
  const rnd = seeded(hash(seedKey));
  const candles: Candle[] = [];

  // نبدأ من سعر أقدم، ثم نسير بخطى عشوائية حتى نقارب endPrice.
  let price = endPrice * (0.72 + rnd() * 0.15);
  const drift = (endPrice - price) / days; // ميل تصاعدي لطيف نحو السعر النهائي
  const vol = endPrice * 0.018; // تقلّب يومي ~1.8%

  const start = new Date();
  start.setDate(start.getDate() - days);

  let cursor = new Date(start);
  for (let i = 0; i < days; i++) {
    // نتخطّى عطلة نهاية الأسبوع (الجمعة=5، السبت=6 بتقويم JS الأحد=0)
    while (cursor.getDay() === 5 || cursor.getDay() === 6) {
      cursor.setDate(cursor.getDate() + 1);
    }
    const open = price;
    const shock = (rnd() - 0.5) * 2 * vol + drift;
    let close = Math.max(0.5, open + shock);
    const wick = vol * (0.4 + rnd());
    const high = Math.max(open, close) + rnd() * wick;
    const low = Math.min(open, close) - rnd() * wick;

    candles.push({
      time: cursor.toISOString().slice(0, 10),
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +Math.max(0.1, low).toFixed(2),
      close: +close.toFixed(2),
    });

    price = close;
    cursor.setDate(cursor.getDate() + 1);
  }

  // نقرّب الإغلاق الأخير إلى السعر الحالي المعلن حتى يتطابقا.
  if (candles.length) {
    const last = candles[candles.length - 1];
    const diff = endPrice - last.close;
    last.close = endPrice;
    last.high = Math.max(last.high, endPrice);
    last.low = Math.min(last.low, endPrice);
    void diff;
  }
  return candles;
}

/** يحوّل الشموع لسلسلة خطّية (للإغلاق فقط). */
export function toLine(candles: Candle[]) {
  return candles.map((c) => ({ time: c.time, value: c.close }));
}
