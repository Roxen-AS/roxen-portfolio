import { useGame } from "../game/GameContext";

export default function ClearanceBar() {
  const { xp, levelTitle, levelIndex, totalLevels, progressPct, muted, toggleMute, isMaxLevel } =
    useGame();

  return (
    <div className="border-t border-[var(--border)] px-4 py-1.5 font-chapter text-[9px] tracking-[0.2em] text-[var(--ink-dim)] sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <span className="hidden shrink-0 text-[var(--gold-dim)] sm:inline">REPUTATION</span>
        <span className="shrink-0 whitespace-nowrap text-[var(--ink)]">
          {levelIndex + 1}/{totalLevels} — {levelTitle}
        </span>
        <div className="h-1 flex-1 overflow-hidden rounded-full border border-[var(--border-bright)] bg-black/40">
          <div
            className="h-full bg-gradient-to-r from-[var(--gold-dim)] to-[var(--gold-bright)]"
            style={{ width: `${isMaxLevel ? 100 : progressPct}%`, transition: "width 0.6s ease" }}
          />
        </div>
        <span data-testid="clearance-xp" className="shrink-0">{xp} XP</span>
        <button
          onClick={toggleMute}
          className="shrink-0 text-sm hover:text-[var(--gold-bright)]"
          aria-label="toggle marker sound"
        >
          {muted ? "🔇" : "🔈"}
        </button>
      </div>
    </div>
  );
}
