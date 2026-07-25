import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useChapterGuide } from "../game/ChapterGuideContext";

const overshoot = [0.34, 1.56, 0.64, 1] as const;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function DogMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  const Tail = animated ? motion.path : "path";

  return (
    <svg viewBox="0 0 64 56" className={className} fill="none">
      <g fill="currentColor">
        <Tail
          d="M50 32 Q61 23 56 17 Q51 21 46 30 Z"
          style={{ transformOrigin: "48px 30px" }}
          {...(animated
            ? {
                animate: { rotate: [0, 22, -8, 14, 0] },
                transition: { duration: 1.1, repeat: Infinity, ease: "easeInOut" },
              }
            : {})}
        />
        <ellipse cx="34" cy="39" rx="18" ry="11" />
        <circle cx="15" cy="25" r="10" />
        <path d="M7 20 Q2 8 13 14 Z" />
        <ellipse cx="5" cy="27" rx="5" ry="3.4" />
        <rect x="11" y="43" width="5" height="11" rx="2.2" />
        <rect x="42" y="43" width="5" height="11" rx="2.2" />
      </g>
    </svg>
  );
}

// A hand-animated idle rig: independent body/tail/ear controls, each running its
// own randomized async loop of spring-based moves so no two cycles look alike.
function LivelyDog({ className }: { className?: string }) {
  const bodyControls = useAnimationControls();
  const tailControls = useAnimationControls();
  const earControls = useAnimationControls();
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    async function bodyLoop() {
      while (mounted.current) {
        const roll = Math.random();
        if (roll < 0.4) {
          // weight shift
          await bodyControls.start({
            x: Math.random() * 8 - 4,
            y: -(Math.random() * 3),
            rotate: Math.random() * 3 - 1.5,
            transition: { type: "spring", stiffness: 50 + Math.random() * 30, damping: 7 },
          });
        } else if (roll < 0.7) {
          // little stretch / settle
          await bodyControls.start({
            scaleX: 1.04,
            scaleY: 0.96,
            transition: { type: "spring", stiffness: 90, damping: 6 },
          });
          await bodyControls.start({
            scaleX: 1,
            scaleY: 1,
            transition: { type: "spring", stiffness: 140, damping: 9 },
          });
        } else {
          // settle back to neutral
          await bodyControls.start({
            x: 0,
            y: 0,
            rotate: 0,
            transition: { type: "spring", stiffness: 45, damping: 9 },
          });
        }
        await wait(1400 + Math.random() * 2600);
      }
    }

    async function tailLoop() {
      while (mounted.current) {
        const bursts = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < bursts && mounted.current; i++) {
          await tailControls.start({
            rotate: 16 + Math.random() * 14,
            transition: { type: "spring", stiffness: 260 + Math.random() * 80, damping: 7 },
          });
          await tailControls.start({
            rotate: -4 - Math.random() * 8,
            transition: { type: "spring", stiffness: 260 + Math.random() * 80, damping: 7 },
          });
        }
        await tailControls.start({
          rotate: 0,
          transition: { type: "spring", stiffness: 180, damping: 11 },
        });
        await wait(500 + Math.random() * 2200);
      }
    }

    async function earLoop() {
      while (mounted.current) {
        await wait(2200 + Math.random() * 4000);
        await earControls.start({
          rotate: -14,
          transition: { type: "spring", stiffness: 320, damping: 8 },
        });
        await earControls.start({
          rotate: 0,
          transition: { type: "spring", stiffness: 200, damping: 10 },
        });
      }
    }

    bodyLoop();
    tailLoop();
    earLoop();

    return () => {
      mounted.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <svg viewBox="0 0 64 56" className={className} fill="none">
      <motion.g animate={tailControls} style={{ transformOrigin: "48px 30px" }} fill="currentColor">
        <path d="M50 32 Q61 23 56 17 Q51 21 46 30 Z" />
      </motion.g>
      <motion.g animate={bodyControls} style={{ transformOrigin: "34px 50px" }} fill="currentColor">
        <ellipse cx="34" cy="39" rx="18" ry="11" />
        <circle cx="15" cy="25" r="10" />
        <ellipse cx="5" cy="27" rx="5" ry="3.4" />
        <rect x="11" y="43" width="5" height="11" rx="2.2" />
        <rect x="42" y="43" width="5" height="11" rx="2.2" />
        <motion.path
          d="M7 20 Q2 8 13 14 Z"
          animate={earControls}
          style={{ transformOrigin: "10px 18px" }}
        />
      </motion.g>
    </svg>
  );
}

export default function CompanionDog() {
  const { activeLine } = useChapterGuide();
  const [visibleLine, setVisibleLine] = useState<string | null>(null);
  const reactControls = useAnimationControls();

  useEffect(() => {
    if (!activeLine) return;
    setVisibleLine(activeLine);
    reactControls.start({
      y: [0, -3, -15, 3, -7, 0],
      rotate: [0, -4, -9, 5, -2, 0],
      transition: { duration: 0.6, ease: overshoot },
    });
    const t = setTimeout(() => setVisibleLine(null), 4800);
    return () => clearTimeout(t);
  }, [activeLine, reactControls]);

  return (
    <div className="pointer-events-none fixed bottom-5 left-4 z-[80] flex items-end gap-3 sm:bottom-8 sm:left-8">
      <motion.div
        animate={reactControls}
        className="shrink-0 text-[var(--gold-dim)] drop-shadow-[0_0_8px_rgba(201,162,39,0.25)]"
      >
        <LivelyDog className="h-10 w-12 sm:h-12 sm:w-14" />
      </motion.div>

      <AnimatePresence>
        {visibleLine && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.5 }}
            className="mb-1 max-w-[220px] border-l border-[var(--gold-dim)] pl-3 font-quote text-sm italic text-[var(--ink-dim)] sm:max-w-xs sm:text-base"
          >
            {visibleLine}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
