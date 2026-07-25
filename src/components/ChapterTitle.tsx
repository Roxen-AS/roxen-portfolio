import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ChapterTitle({
  numeral,
  title,
  subtitle,
}: {
  numeral: string;
  title: string;
  subtitle: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const numeralY = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const titleY = useTransform(scrollYProgress, [0, 1], [10, -20]);

  return (
    <div ref={ref} className="relative mb-14 flex items-end gap-4 overflow-hidden sm:mb-20">
      <motion.div
        style={{ y: numeralY }}
        className="font-chapter select-none text-[7rem] leading-none text-[var(--gold-dim)] opacity-25 sm:text-[11rem]"
      >
        {numeral}
      </motion.div>
      <motion.div style={{ y: titleY }} className="pb-3 sm:pb-6">
        <div className="chapter-label">{subtitle}</div>
        <h2 className="font-chapter mt-2 text-3xl tracking-wide text-[var(--ink)] sm:text-5xl">
          {title}
        </h2>
        <div className="divider-gold mt-4 w-20" />
      </motion.div>
    </div>
  );
}
