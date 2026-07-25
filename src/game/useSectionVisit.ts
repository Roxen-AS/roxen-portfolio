import { useEffect, useRef } from "react";
import { useGame } from "./GameContext";

export function useSectionVisit(achievementId: string) {
  const ref = useRef<HTMLElement | null>(null);
  const { unlock } = useGame();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            unlock(achievementId);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [achievementId, unlock]);

  return ref;
}
