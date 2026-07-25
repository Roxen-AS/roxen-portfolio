import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { useGame } from "../game/GameContext";
import { useChapterSection } from "../game/useChapterSection";

export default function Hero() {
  const { unlock } = useGame();
  const ref = useChapterSection("boot_complete", "dossier", "Stay a while. This part's worth it.");

  return (
    <section
      ref={ref}
      id="dossier"
      className="relative flex min-h-[92vh] flex-col items-center justify-center px-4 text-center sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <div className="chapter-label">A PERSONAL LEGEND, STILL BEING WRITTEN</div>

        <h1 className="font-chapter mt-4 text-6xl tracking-wide text-[var(--ink)] sm:text-8xl">
          AKASH SARANGI
        </h1>

        <div className="divider-gold mx-auto mt-6 w-24" />

        <p className="font-quote mx-auto mt-6 max-w-xl text-xl italic text-[var(--ink)]/90 sm:text-2xl">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="font-chapter rounded border border-[var(--border-bright)] px-5 py-2.5 tracking-[0.2em] text-[var(--ink)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-bright)]"
          >
            GET IN TOUCH
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => unlock("github_click")}
            className="font-chapter rounded border border-[var(--border-bright)] px-5 py-2.5 tracking-[0.2em] text-[var(--ink)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-bright)]"
          >
            THE WORK ↗
          </a>
        </div>
      </motion.div>

      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-[var(--gold-dim)]"
      >
        <span className="font-chapter text-[10px] tracking-[0.3em]">SCROLL</span>
        <span className="h-8 w-px bg-current" />
      </motion.div>
    </section>
  );
}
