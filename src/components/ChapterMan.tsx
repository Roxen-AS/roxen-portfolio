import { motion } from "framer-motion";
import ChapterTitle from "./ChapterTitle";
import { useChapterSection } from "../game/useChapterSection";

const STATS = [
  { value: "20–35%", label: "cut from cloud spend, shipped in production" },
  { value: "10K+", label: "requests a day, sustained without drama" },
  { value: "97%", label: "wake-word accuracy, built alone, for no client at all" },
];

export default function ChapterMan() {
  const ref = useChapterSection(
    "man_view",
    "man",
    "He doesn't introduce himself. He doesn't have to."
  );

  return (
    <section ref={ref} id="man" className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32">
      <ChapterTitle numeral="I" title="The Man" subtitle="01 // WHO HE IS" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="space-y-5 font-quote text-lg leading-relaxed text-[var(--ink)]/90 sm:text-xl"
      >
        <p>
          Three years into a computer science degree that stopped teaching him anything new a
          while ago. He builds backend and AI infrastructure — not because it's fashionable, but
          because it's where the real damage happens: fragmented data nobody wants to own, cloud
          bills quietly bleeding a company dry, a court system with centuries of judgments and no
          way to search them. He walks in, makes it make sense, and doesn't stay to take a bow.
        </p>
        <p>
          The kind of engineer companies take seriously before they've finished the interview —
          not because he says the right things, but because he's already three moves ahead on the
          problem they just described. Ask anyone who's worked a room with him: he's the one with
          the idea nobody else was building toward.
        </p>
      </motion.div>

      <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[var(--border)] pt-12 sm:grid-cols-3">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <div className="font-chapter text-4xl text-[var(--gold-bright)] text-glow-gold sm:text-5xl">
              {stat.value}
            </div>
            <div className="mt-2 text-sm leading-snug text-[var(--ink-dim)]">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
