import { useMemo, useState } from "react";
import { caseFiles } from "../data/profile";
import { useLiveRepoStats } from "../hooks/useLiveRepoStats";
import { useGame } from "../game/GameContext";
import { useChapterSection } from "../game/useChapterSection";
import ChapterTitle from "./ChapterTitle";
import WorkEntry from "./WorkEntry";

type Filter = "all" | "primary" | "side";

export default function ChapterWork() {
  const ref = useChapterSection("work_view", "work", "This is the part that matters most.");
  const { unlock } = useGame();
  const [filter, setFilter] = useState<Filter>("all");
  const [filterTouched, setFilterTouched] = useState(false);
  const repoUrls = useMemo(() => caseFiles.map((f) => f.repo), []);
  const { getFor } = useLiveRepoStats(repoUrls);

  const visible = caseFiles.filter((f) => filter === "all" || f.priority === filter);

  function handleFilter(f: Filter) {
    setFilter(f);
    if (!filterTouched) {
      setFilterTouched(true);
      unlock("quest_filter");
    }
  }

  return (
    <section ref={ref} id="work" className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32">
      <ChapterTitle numeral="IV" title="The Work" subtitle="04 // WHAT'S ACTUALLY BEEN BUILT" />

      <div className="-mt-8 mb-10 flex flex-wrap gap-5 font-chapter text-xs tracking-[0.2em]">
        {(["all", "primary", "side"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => handleFilter(f)}
            className={
              filter === f
                ? "text-[var(--gold-bright)] underline underline-offset-4"
                : "text-[var(--ink-dim)] hover:text-[var(--gold-dim)]"
            }
          >
            {f === "all" ? "EVERYTHING" : f === "primary" ? "SIGNATURE WORK" : "SIDE PURSUITS"}
          </button>
        ))}
      </div>

      <div>
        {visible.map((file, i) => (
          <WorkEntry key={file.id} file={file} liveStats={getFor(file.repo)} index={i} />
        ))}
      </div>
    </section>
  );
}
