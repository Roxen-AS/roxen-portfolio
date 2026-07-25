import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { useGame } from "../game/GameContext";
import { useChapterSection } from "../game/useChapterSection";
import ChapterTitle from "./ChapterTitle";

export default function ChapterTable() {
  const ref = useChapterSection("table_view", "table", "Last stop. He's listening.");
  const { unlock } = useGame();

  return (
    <section
      ref={ref}
      id="table"
      className="mx-auto flex min-h-[80vh] max-w-3xl flex-col justify-center px-4 py-24 text-center sm:px-6"
    >
      <ChapterTitle numeral="VI" title="The Table" subtitle="06 // HOW TO REACH HIM" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-quote mx-auto max-w-lg text-lg italic leading-relaxed text-[var(--ink)]/85">
          Open to the right conversation — a collaboration, a freelance engagement, or an
          argument about backend architecture worth having.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="font-chapter mt-10 block text-2xl tracking-wide text-[var(--gold-bright)] text-glow-gold sm:text-3xl"
        >
          {profile.email}
        </a>

        <a
          href={`tel:${profile.phone.replace(/\s/g, "")}`}
          className="mt-3 block text-[var(--ink-dim)] hover:text-[var(--ink)]"
        >
          {profile.phone}
        </a>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 font-chapter text-xs tracking-[0.2em] text-[var(--ink-dim)]">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => unlock("github_click")}
            className="hover:text-[var(--gold-bright)]"
          >
            GITHUB
          </a>
          {profile.linkedin && (
            <>
              <span>·</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--gold-bright)]"
              >
                LINKEDIN
              </a>
            </>
          )}
          <span>·</span>
          <span>{profile.location}</span>
        </div>
      </motion.div>

      <footer className="font-chapter mt-24 text-[10px] tracking-[0.3em] text-[var(--ink-dim)]">
        AKASH SARANGI · {new Date().getFullYear()}
      </footer>
    </section>
  );
}
