import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "../game/GameContext";

export default function AchievementToasts() {
  const { queue, dismissToast } = useGame();
  const current = queue[0];

  useEffect(() => {
    if (!current) return;
    const t = setTimeout(() => dismissToast(current.id), 2600);
    return () => clearTimeout(t);
  }, [current, dismissToast]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[18%] z-[90] flex justify-center">
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ rotateY: 0, scale: 0.5 }}
              animate={{ rotateY: 360, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ transformStyle: "preserve-3d" }}
              className="coin-face flex h-16 w-16 items-center justify-center rounded-full sm:h-20 sm:w-20"
            >
              <span className="font-chapter text-2xl sm:text-3xl">§</span>
            </motion.div>
            <div className="chapter-label mt-3">A MARKER EARNED</div>
            <div className="font-chapter mt-1 text-lg text-[var(--ink)] sm:text-xl">
              {current.title}
            </div>
            <div className="mt-1 text-xs text-[var(--gold-dim)]">+{current.xp} XP</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
