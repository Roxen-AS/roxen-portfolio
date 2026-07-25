import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface ChapterGuideValue {
  activeLine: string | null;
  setActiveChapter: (chapterId: string, line: string) => void;
}

const ChapterGuideContext = createContext<ChapterGuideValue | null>(null);

export function ChapterGuideProvider({ children }: { children: ReactNode }) {
  const [activeLine, setActiveLine] = useState<string | null>(null);
  const currentChapter = useRef<string | null>(null);

  const setActiveChapter = useCallback((chapterId: string, line: string) => {
    if (currentChapter.current === chapterId) return;
    currentChapter.current = chapterId;
    setActiveLine(line);
  }, []);

  const value = useMemo(() => ({ activeLine, setActiveChapter }), [activeLine, setActiveChapter]);

  return <ChapterGuideContext.Provider value={value}>{children}</ChapterGuideContext.Provider>;
}

export function useChapterGuide(): ChapterGuideValue {
  const ctx = useContext(ChapterGuideContext);
  if (!ctx) throw new Error("useChapterGuide must be used within ChapterGuideProvider");
  return ctx;
}
