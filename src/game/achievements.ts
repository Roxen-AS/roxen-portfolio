export interface Achievement {
  id: string;
  title: string;
  description: string;
  xp: number;
  secret?: boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "boot_complete", title: "AN INTRODUCTION MADE", description: "Arrived at the beginning.", xp: 50 },
  { id: "man_view", title: "THE MAN, MET", description: "Read who he actually is.", xp: 60 },
  { id: "ledger_view", title: "THE LEDGER OPENED", description: "Read through the path so far.", xp: 75 },
  { id: "arsenal_view", title: "THE ARSENAL EXAMINED", description: "Looked over the tools of the trade.", xp: 75 },
  { id: "work_view", title: "THE WORK FOUND", description: "Reached the work itself.", xp: 75 },
  { id: "case_opened", title: "A CLOSER LOOK", description: "Opened the detail on a piece of work.", xp: 60 },
  { id: "archive_dive", title: "NO DETAIL SPARED", description: "Read the detail on three or more.", xp: 100 },
  { id: "quest_filter", title: "KNOWS WHAT THEY WANT", description: "Narrowed the work down to what matters to you.", xp: 40 },
  { id: "markers_view", title: "THE MARKERS COUNTED", description: "Reviewed what's been earned.", xp: 75 },
  { id: "github_click", title: "CHECKED THE SOURCE", description: "Went to see the work firsthand.", xp: 60 },
  { id: "table_view", title: "FOUND THE DOOR", description: "Reached the way to reach him.", xp: 50 },
  { id: "konami", title: "AN OLD MARKER, DUG UP", description: "Knew a way in that wasn't posted anywhere.", xp: 150, secret: true },
  { id: "completionist", title: "A NAME WORTH KNOWING", description: "Left nothing on the table.", xp: 200, secret: true },
];

export const ACHIEVEMENT_MAP: Record<string, Achievement> = Object.fromEntries(
  ACHIEVEMENTS.map((a) => [a.id, a])
);

export interface LevelDef {
  title: string;
  threshold: number;
}

export const LEVELS: LevelDef[] = [
  { title: "A STRANGER", threshold: 0 },
  { title: "SOMEONE WORTH WATCHING", threshold: 100 },
  { title: "KNOWN BY REPUTATION", threshold: 250 },
  { title: "TRUSTED ON SIGHT", threshold: 400 },
  { title: "VOUCHED FOR", threshold: 600 },
  { title: "ONE OF THE FEW", threshold: 800 },
  { title: "A NAME THAT OPENS DOORS", threshold: 935 },
];
