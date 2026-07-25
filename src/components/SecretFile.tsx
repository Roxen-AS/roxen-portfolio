import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "../game/GameContext";
import { DogMark } from "./CompanionDog";

export default function SecretFile() {
  const { unlocked } = useGame();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (unlocked.includes("konami") && !dismissed) setOpen(true);
  }, [unlocked, dismissed]);

  function close() {
    setOpen(false);
    setDismissed(true);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
            className="panel-edge max-w-lg bg-[var(--bg-panel)] p-6 sm:p-8"
          >
            <motion.div
              initial={{ rotate: -20, y: -10 }}
              animate={{ rotate: 0, y: 0 }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="mx-auto mb-4 h-14 w-16 text-[var(--gold-dim)]"
            >
              <DogMark animated className="h-full w-full" />
            </motion.div>
            <div className="chapter-label text-center">THE DOG DUG SOMETHING UP</div>
            <h3 className="font-chapter mt-3 text-center text-3xl text-[var(--ink)]">
              Not everyone finds the door
            </h3>
            <p className="font-quote mt-5 text-base italic leading-relaxed text-[var(--ink)]/90">
              That's the same instinct Akash runs on: find the way in nobody bothered to look for,
              and use it — quietly, without announcing it first.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/70">
              Off the record: he ships side projects faster than most people finish reading the
              spec, keeps a working mental map of every stack he's touched, and has never met a
              fragmented dataset he didn't want to put in order. Not loud about any of it. Just
              reliably, quietly, the one who already figured it out.
            </p>
            <button
              onClick={close}
              className="font-chapter mt-6 rounded border border-[var(--gold-dim)] px-4 py-2 text-xs tracking-[0.2em] text-[var(--gold-bright)] transition-colors hover:bg-[var(--gold)] hover:text-black"
            >
              CLOSE
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
