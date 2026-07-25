import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function TitleCard({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<"quote" | "name" | "closing">("quote");

  // Keep the latest onDone in a ref so the timers below never need to reset
  // just because a parent re-render handed us a new function identity.
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const t1 = setTimeout(() => setStage("name"), 2400);
    const t2 = setTimeout(() => setStage("closing"), 4400);
    const t3 = setTimeout(() => onDoneRef.current(), 5300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const closing = stage === "closing";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)] px-6"
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ duration: 0.7, delay: closing ? 0.35 : 0 }}
      style={{ pointerEvents: closing ? "none" : "auto" }}
    >
      <motion.div
        className="letterbox-bar top-0"
        initial={{ height: "8vh" }}
        animate={{ height: closing ? 0 : "8vh" }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      <motion.div
        className="letterbox-bar bottom-0"
        initial={{ height: "8vh" }}
        animate={{ height: closing ? 0 : "8vh" }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />

      <AnimatePresence mode="wait">
        {stage === "quote" && (
          <motion.p
            key="quote"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="font-quote max-w-lg text-center text-xl italic leading-relaxed text-[var(--ink-dim)] sm:text-2xl"
          >
            "When you want something, all the universe conspires in helping you achieve it."
            <span className="font-chapter mt-4 block text-xs not-italic tracking-[0.3em] text-[var(--gold-dim)]">
              — PAULO COELHO, THE ALCHEMIST
            </span>
          </motion.p>
        )}

        {(stage === "name" || stage === "closing") && (
          <motion.div
            key="name"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-center"
          >
            <h1 className="font-chapter text-5xl tracking-wide text-[var(--ink)] sm:text-7xl">
              AKASH SARANGI
            </h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeInOut" }}
              className="divider-gold mx-auto mt-5 w-40 origin-center"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
