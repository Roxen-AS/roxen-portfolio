import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import { ACHIEVEMENTS, ACHIEVEMENT_MAP, LEVELS } from "./achievements";
import { playBeep } from "./sound";

const STORAGE_KEY = "roxen_dossier_progress_v1";

interface ToastItem {
  id: string;
  title: string;
  xp: number;
}

interface GameState {
  xp: number;
  unlocked: string[];
  openedCaseFiles: string[];
  muted: boolean;
  queue: ToastItem[];
}

type GameAction =
  | { type: "UNLOCK"; id: string }
  | { type: "OPEN_CASE_FILE"; id: string }
  | { type: "DISMISS_TOAST"; id: string }
  | { type: "TOGGLE_MUTE" }
  | { type: "HYDRATE"; payload: Partial<GameState> };

const initialState: GameState = {
  xp: 0,
  unlocked: [],
  openedCaseFiles: [],
  muted: false,
  queue: [],
};

const NON_COMPLETIONIST_TOTAL = ACHIEVEMENTS.filter((a) => a.id !== "completionist").length;

function applyUnlock(state: GameState, id: string): GameState {
  if (state.unlocked.includes(id)) return state;
  const achievement = ACHIEVEMENT_MAP[id];
  if (!achievement) return state;

  const unlocked = [...state.unlocked, id];
  const xp = state.xp + achievement.xp;
  const queue = [...state.queue, { id, title: achievement.title, xp: achievement.xp }];
  let next: GameState = { ...state, unlocked, xp, queue };

  const earnedNonCompletionist = unlocked.filter((u) => u !== "completionist").length;
  if (
    id !== "completionist" &&
    earnedNonCompletionist === NON_COMPLETIONIST_TOTAL &&
    !unlocked.includes("completionist")
  ) {
    next = applyUnlock(next, "completionist");
  }

  return next;
}

function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "UNLOCK":
      return applyUnlock(state, action.id);

    case "OPEN_CASE_FILE": {
      if (state.openedCaseFiles.includes(action.id)) return state;
      const openedCaseFiles = [...state.openedCaseFiles, action.id];
      let next: GameState = { ...state, openedCaseFiles };
      if (openedCaseFiles.length === 1) next = applyUnlock(next, "case_opened");
      if (openedCaseFiles.length === 3) next = applyUnlock(next, "archive_dive");
      return next;
    }

    case "DISMISS_TOAST":
      return { ...state, queue: state.queue.filter((q) => q.id !== action.id) };

    case "TOGGLE_MUTE":
      return { ...state, muted: !state.muted };

    case "HYDRATE":
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

interface GameContextValue {
  xp: number;
  unlocked: string[];
  openedCaseFiles: string[];
  muted: boolean;
  queue: ToastItem[];
  levelIndex: number;
  levelTitle: string;
  totalLevels: number;
  progressPct: number;
  isMaxLevel: boolean;
  unlock: (id: string) => void;
  openCaseFile: (id: string) => void;
  dismissToast: (id: string) => void;
  toggleMute: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const lastQueueLength = useRef(0);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const payload = JSON.parse(raw);
        dispatch({ type: "HYDRATE", payload });
        lastQueueLength.current = 0;
      }
    } catch {
      // ignore corrupted storage
    } finally {
      hydrated.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          xp: state.xp,
          unlocked: state.unlocked,
          openedCaseFiles: state.openedCaseFiles,
          muted: state.muted,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [state.xp, state.unlocked, state.openedCaseFiles, state.muted]);

  useEffect(() => {
    if (state.queue.length > lastQueueLength.current && !state.muted) {
      playBeep();
    }
    lastQueueLength.current = state.queue.length;
  }, [state.queue, state.muted]);

  let levelIndex = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (state.xp >= LEVELS[i].threshold) levelIndex = i;
  }
  const isMaxLevel = levelIndex === LEVELS.length - 1;
  const currentThreshold = LEVELS[levelIndex].threshold;
  const nextThreshold = LEVELS[levelIndex + 1]?.threshold;
  const progressPct = isMaxLevel
    ? 100
    : Math.min(
        100,
        Math.round(((state.xp - currentThreshold) / (nextThreshold! - currentThreshold)) * 100)
      );

  const unlock = useCallback((id: string) => dispatch({ type: "UNLOCK", id }), []);
  const openCaseFile = useCallback((id: string) => dispatch({ type: "OPEN_CASE_FILE", id }), []);
  const dismissToast = useCallback((id: string) => dispatch({ type: "DISMISS_TOAST", id }), []);
  const toggleMute = useCallback(() => dispatch({ type: "TOGGLE_MUTE" }), []);

  const value: GameContextValue = useMemo(
    () => ({
      xp: state.xp,
      unlocked: state.unlocked,
      openedCaseFiles: state.openedCaseFiles,
      muted: state.muted,
      queue: state.queue,
      levelIndex,
      levelTitle: LEVELS[levelIndex].title,
      totalLevels: LEVELS.length,
      progressPct,
      isMaxLevel,
      unlock,
      openCaseFile,
      dismissToast,
      toggleMute,
    }),
    [
      state.xp,
      state.unlocked,
      state.openedCaseFiles,
      state.muted,
      state.queue,
      levelIndex,
      progressPct,
      isMaxLevel,
      unlock,
      openCaseFile,
      dismissToast,
      toggleMute,
    ]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
