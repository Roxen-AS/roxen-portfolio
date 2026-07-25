import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { missions, education } from "../data/profile";
import ChapterTitle from "./ChapterTitle";
import { useChapterSection } from "../game/useChapterSection";

export default function ChapterLedger() {
  const sectionRef = useChapterSection("ledger_view", "ledger", "This is where it started.");
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start center", "end center"],
  });
  const markerHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} id="ledger" className="mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-32">
      <ChapterTitle numeral="II" title="The Ledger" subtitle="02 // WHERE IT'S LED" />

      <div ref={lineRef} className="relative">
        <div className="absolute top-0 bottom-0 left-4 w-px bg-[var(--border-bright)] sm:left-1/2" />
        <motion.div
          style={{ height: markerHeight }}
          className="absolute top-0 left-4 w-px bg-gradient-to-b from-[var(--gold)] to-transparent sm:left-1/2"
        />

        <div className="space-y-20 sm:space-y-28">
          {missions.map((mission, i) => {
            const alignRight = i % 2 === 1;
            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
                  alignRight ? "sm:ml-auto sm:pl-14 sm:text-left" : "sm:pr-14 sm:text-right"
                }`}
              >
                <span className="absolute top-2 left-2.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[var(--gold)] shadow-[0_0_10px_var(--gold)] sm:left-auto sm:right-auto sm:translate-x-0"
                  style={alignRight ? { left: "-1.9rem" } : {}}
                />
                <div className="chapter-label">{mission.period}</div>
                <h3 className="font-chapter mt-2 text-2xl text-[var(--ink)] sm:text-3xl">
                  {mission.org}
                </h3>
                <div className="font-quote mt-1 text-lg italic text-[var(--gold-dim)]">
                  {mission.role}
                </div>
                <p className="font-quote mt-4 text-base italic leading-relaxed text-[var(--ink)]/70">
                  {mission.briefing}
                </p>
                <ul
                  className={`mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink)]/85 ${
                    alignRight ? "" : "sm:ml-auto"
                  }`}
                >
                  {mission.objectives.map((obj, oi) => (
                    <li key={oi}>{obj}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20 border-t border-[var(--border)] pt-10 text-center"
      >
        <div className="chapter-label">WHERE IT STARTED</div>
        <h3 className="font-chapter mt-2 text-xl text-[var(--ink)]">{education.institution}</h3>
        <div className="mt-1 text-sm text-[var(--ink-dim)]">
          {education.degree} · CGPA {education.cgpa} · {education.period} · {education.location}
        </div>
      </motion.div>
    </section>
  );
}
