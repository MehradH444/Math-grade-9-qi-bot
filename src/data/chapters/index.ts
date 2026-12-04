import { chapterRegistry } from '@/registry/chapterRegistry';
import { chapter4Data } from './chapter4';

/**
 * ثبت ماژولار فصل‌ها بر اساس اصل باز-بسته (Open-Closed Principle):
 * در آینده برای افزودن فصل‌های ۱ تا ۸، کافی است فایل فصل جدید را import کرده
 * و متد chapterRegistry.registerChapter را صدا بزنید.
 */
export function initializeCurriculumRegistry(): void {
  chapterRegistry.registerChapter(chapter4Data);
}

// اجرای خودکار ثبت هنگام بارگذاری ماژول
initializeCurriculumRegistry();

export { chapter4Data };
