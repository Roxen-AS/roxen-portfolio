import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillTree } from "../data/profile";
import { useGame } from "../game/GameContext";
import { useChapterSection } from "../game/useChapterSection";
import ChapterTitle from "./ChapterTitle";

const UNLOCK_THRESHOLDS = [0, 120, 240, 360, 480, 600];

export default function ChapterArsenal() {
  const ref = useChapterSection(
    "arsenal_view",
    "arsenal",
    "He doesn't talk about this part. Doesn't have to."
  );
  const { xp } = useGame();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section ref={ref} id="arsenal" className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32">
      <ChapterTitle numeral="III" title="The Arsenal" subtitle="03 // TOOLS OF THE TRADE" />
      <p className="font-quote -mt-8 mb-10 text-base italic text-[var(--ink-dim)]">
        every case opens eventually, once you've earned the right to see inside
      </p>

      <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {skillTree.map((node, i) => {
          const threshold = UNLOCK_THRESHOLDS[i] ?? 0;
          const isUnlocked = xp >= threshold;
          const isOpen = openIndex === i && isUnlocked;

          return (
            <div key={node.category}>
              <button
                onClick={() => isUnlocked && setOpenIndex(isOpen ? null : i)}
                disabled={!isUnlocked}
                className={`flex w-full items-center justify-between gap-4 py-6 text-left transition-colors ${
                  isUnlocked ? "cursor-pointer hover:bg-white/[0.02]" : "cursor-default opacity-40"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-chapter text-lg text-[var(--gold-dim)]">
                    {isUnlocked ? node.glyph : "✕"}
                  </span>
                  <div>
                    <div className="font-chapter text-xl tracking-wide text-[var(--ink)] sm:text-2xl">
                      {node.category}
                    </div>
                    {!isUnlocked && (
                      <div className="chapter-label mt-1">SEALED — {threshold} XP TO OPEN</div>
                    )}
                  </div>
                </div>
                {isUnlocked && (
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="font-chapter shrink-0 text-2xl text-[var(--gold)]"
                  >
                    +
                  </motion.span>
                )}
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-10">
                      <div className="mb-3 h-1 w-full max-w-xs overflow-hidden rounded-full border border-[var(--border-bright)] bg-black/40">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${node.level}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-[var(--gold-dim)] to-[var(--gold-bright)]"
                        />
                      </div>
                      <p className="font-quote max-w-xl text-lg italic leading-relaxed text-[var(--ink)]/80">
                        {node.skills.join(" · ")}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
