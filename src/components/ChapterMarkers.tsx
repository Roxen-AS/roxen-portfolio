import { motion } from "framer-motion";
import { commendations } from "../data/profile";
import { useChapterSection } from "../game/useChapterSection";
import ChapterTitle from "./ChapterTitle";

const metalColor: Record<string, string> = {
  gold: "#f0c869",
  silver: "#c7cdd6",
  bronze: "#c58b57",
  citation: "#f0c869",
};

export default function ChapterMarkers() {
  const ref = useChapterSection("markers_view", "markers", "Quiet. But earned.");

  return (
    <section ref={ref} id="markers" className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32">
      <ChapterTitle numeral="V" title="The Markers" subtitle="05 // WHAT'S BEEN EARNED" />
      <p className="font-quote -mt-8 mb-14 text-base italic text-[var(--ink-dim)]">
        hover a coin to see what it's worth
      </p>

      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3" style={{ perspective: 1000 }}>
        {commendations.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
            className="group h-40"
            style={{ perspective: 800 }}
          >
            <motion.div
              className="relative h-full w-full"
              style={{ transformStyle: "preserve-3d" }}
              whileHover={{ rotateY: 180 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <div
                className="coin-face absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-full"
                style={{ backfaceVisibility: "hidden", borderColor: metalColor[c.rank] }}
              >
                <span className="font-chapter text-2xl" style={{ color: metalColor[c.rank] }}>
                  §
                </span>
                <span className="chapter-label px-2 text-center text-[9px] leading-tight">
                  {c.rank.toUpperCase()} MARKER
                </span>
              </div>

              <div
                className="coin-face absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-full px-4 text-center"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  borderColor: metalColor[c.rank],
                }}
              >
                <div className="font-chapter text-xs leading-tight text-[var(--ink)]">
                  {c.title}
                </div>
                <div className="text-[10px] leading-tight text-[var(--ink-dim)]">{c.detail}</div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
