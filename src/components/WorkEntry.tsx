import { useState } from "react";
import { motion } from "framer-motion";
import type { CaseFile } from "../data/profile";
import type { RepoStats } from "../hooks/useLiveRepoStats";
import { useGame } from "../game/GameContext";

function timeAgo(iso: string): string {
  if (!iso) return "";
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export default function WorkEntry({
  file,
  liveStats,
  index,
}: {
  file: CaseFile;
  liveStats?: RepoStats;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const { openCaseFile } = useGame();

  function toggleExpanded() {
    if (!expanded) openCaseFile(file.id);
    setExpanded((e) => !e);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-[auto_1fr] gap-6 border-b border-[var(--border)] py-12 first:pt-0 sm:gap-10"
    >
      <div className="font-chapter select-none text-4xl leading-none text-[var(--gold-dim)] opacity-40 sm:text-6xl">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div>
        <div className="chapter-label">
          {file.status} · {file.period}
        </div>
        <h3 className="font-chapter mt-2 text-2xl text-[var(--ink)] sm:text-4xl">{file.title}</h3>
        <p className="font-quote mt-3 max-w-2xl text-lg italic leading-relaxed text-[var(--ink)]/85">
          {file.briefing}
        </p>

        {expanded && (
          <ul className="mt-4 max-w-2xl space-y-2 text-sm leading-relaxed text-[var(--ink)]/80">
            {file.intel.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        )}

        <button
          onClick={toggleExpanded}
          className="font-chapter mt-4 text-xs tracking-[0.2em] text-[var(--gold-dim)] hover:text-[var(--gold-bright)]"
        >
          {expanded ? "SHOW LESS" : "READ MORE"}
        </button>

        <p className="font-quote mt-4 max-w-2xl text-sm italic text-[var(--ink-dim)]">
          {file.tags.join(" · ")}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 chapter-label text-[var(--ink-dim)]">
          {liveStats ? (
            <>
              <span>★ {liveStats.stars}</span>
              <span>{timeAgo(liveStats.updatedAt)}</span>
            </>
          ) : file.repo ? (
            <span className="opacity-50">SYNCING LIVE DATA</span>
          ) : (
            <span className="opacity-50">PRIVATE REPO</span>
          )}
          {file.repo && (
            <a
              href={file.repo}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--gold-dim)] hover:text-[var(--gold-bright)]"
            >
              REPO ↗
            </a>
          )}
          {file.liveUrl && (
            <a
              href={file.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--gold-dim)] hover:text-[var(--gold-bright)]"
            >
              LIVE ↗
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
