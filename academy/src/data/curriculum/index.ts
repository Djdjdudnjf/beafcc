import type { Lesson, Level } from "./types";
import { level1 } from "./level1";
import { level2 } from "./level2";
import { level3 } from "./level3";
import { level4 } from "./level4";
import { level5 } from "./level5";

export * from "./types";

export const levels: Level[] = [level1, level2, level3, level4, level5];

/** قائمة مسطّحة بكل الدروس بالترتيب — مفيدة للتنقّل «السابق/التالي». */
export const allLessons: Lesson[] = levels.flatMap((l) => l.lessons);

export const totalLessons = allLessons.length;

/** يجد درساً بمعرّفه. */
export function getLesson(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}

/** الدرس السابق والتالي في المسار العام. */
export function getNeighbors(id: string): { prev?: Lesson; next?: Lesson } {
  const i = allLessons.findIndex((l) => l.id === id);
  if (i === -1) return {};
  return {
    prev: i > 0 ? allLessons[i - 1] : undefined,
    next: i < allLessons.length - 1 ? allLessons[i + 1] : undefined,
  };
}

/** يجد المستوى الذي ينتمي له درس. */
export function getLevelOf(id: string): Level | undefined {
  return levels.find((lv) => lv.lessons.some((l) => l.id === id));
}
