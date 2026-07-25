import { useEffect, useRef } from "react";
import { useGame } from "./GameContext";
import { useChapterGuide } from "./ChapterGuideContext";

export function useChapterSection(achievementId: string, chapterId: string, dogLine: string) {
  const ref = useRef<HTMLElement | null>(null);
  const { unlock } = useGame();
  const { setActiveChapter } = useChapterGuide();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const achievementObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            unlock(achievementId);
            achievementObserver.disconnect();
          }
        }
      },
      { threshold: 0.35 }
    );
    achievementObserver.observe(el);

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio > 0.5) {
            setActiveChapter(chapterId, dogLine);
          }
        }
      },
      { threshold: [0, 0.5, 0.75] }
    );
    chapterObserver.observe(el);

    return () => {
      achievementObserver.disconnect();
      chapterObserver.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [achievementId, chapterId, dogLine]);

  return ref;
}
