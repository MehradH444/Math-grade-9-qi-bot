import { ChapterModule } from '@/types/curriculum';

export interface ChapterPlaceholderMeta {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  isAvailable: boolean;
}

/**
 * الگوی Modular Registry منطبق بر اصل Open-Closed:
 * برای افزودن فصل‌های ۱ تا ۸ در آینده، نیازی به دستکاری کدهای هسته نیست؛
 * کافی است ماژول فصل جدید متد registerChapter را صدا بزند.
 */
class CurriculumRegistry {
  private chapters: Map<string, ChapterModule> = new Map();

  private readonly allChaptersSkeleton: ChapterPlaceholderMeta[] = [
    { id: 'chapter-1', chapterNumber: 1, title: 'فصل ۱: مجموعه‌ها', subtitle: 'مفاهیم مجموعه، زیرمجموعه و اعمال روی مجموعه‌ها', isAvailable: false },
    { id: 'chapter-2', chapterNumber: 2, title: 'فصل ۲: عددهای حقیقی', subtitle: 'اعداد گویا، گنگ و قدرمطلق', isAvailable: false },
    { id: 'chapter-3', chapterNumber: 3, title: 'فصل ۳: استدلال و اثبات در هندسه', subtitle: 'هم‌نهشتی مثلث‌ها و تشابه', isAvailable: false },
    { id: 'chapter-4', chapterNumber: 4, title: 'فصل ۴: توان و ریشه', subtitle: 'توان صحیح، نماد علمی، ریشه‌گیری و رادیکال‌ها', isAvailable: true },
    { id: 'chapter-5', chapterNumber: 5, title: 'فصل ۵: عبارت‌های جبری', subtitle: 'اتحادهای جبری و تجزیه عبارت‌ها', isAvailable: false },
    { id: 'chapter-6', chapterNumber: 6, title: 'فصل ۶: خط و معادله‌های خطی', subtitle: 'شیب خط، معادله خط و دستگاه معادلات', isAvailable: false },
    { id: 'chapter-7', chapterNumber: 7, title: 'فصل ۷: عبارت‌های گویا', subtitle: 'ساده‌سازی و اعمال اصلی روی عبارت‌های گویا', isAvailable: false },
    { id: 'chapter-8', chapterNumber: 8, title: 'فصل ۸: حجم و مساحت', subtitle: 'کره، هرم، مخروط و مقاطع مخروطی', isAvailable: false },
  ];

  public registerChapter(chapter: ChapterModule): void {
    this.chapters.set(chapter.id, chapter);
  }

  public getChapter(chapterId: string): ChapterModule | undefined {
    return this.chapters.get(chapterId);
  }

  public getActiveOrFirstChapter(preferredId = 'chapter-4'): ChapterModule | undefined {
    if (this.chapters.has(preferredId)) {
      return this.chapters.get(preferredId);
    }
    const firstKey = this.chapters.keys().next().value;
    return firstKey ? this.chapters.get(firstKey) : undefined;
  }

  public getAllChaptersCatalog(): ChapterPlaceholderMeta[] {
    return this.allChaptersSkeleton.map((meta) => ({
      ...meta,
      isAvailable: this.chapters.has(meta.id),
    }));
  }

  public getRegisteredChapters(): ChapterModule[] {
    return Array.from(this.chapters.values()).sort(
      (a, b) => a.chapterNumber - b.chapterNumber
    );
  }
}

export const chapterRegistry = new CurriculumRegistry();
