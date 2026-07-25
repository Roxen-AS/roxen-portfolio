import { useEffect, useState } from "react";

export interface RepoStats {
  stars: number;
  updatedAt: string;
  language: string | null;
}

type StatsMap = Record<string, RepoStats>;

function repoKeyFromUrl(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
  return match ? `${match[1]}/${match[2]}` : null;
}

export function useLiveRepoStats(repoUrls: (string | undefined)[]) {
  const [stats, setStats] = useState<StatsMap>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      const keys = repoUrls.map(repoKeyFromUrl).filter((k): k is string => !!k);
      const results = await Promise.all(
        keys.map(async (key) => {
          try {
            const res = await fetch(`https://api.github.com/repos/${key}`);
            if (!res.ok) return null;
            const json = await res.json();
            return {
              key,
              stats: {
                stars: json.stargazers_count ?? 0,
                updatedAt: json.pushed_at ?? json.updated_at ?? "",
                language: json.language ?? null,
              } as RepoStats,
            };
          } catch {
            return null;
          }
        })
      );

      if (cancelled) return;
      const next: StatsMap = {};
      for (const r of results) {
        if (r) next[r.key] = r.stats;
      }
      setStats(next);
      setLoaded(true);
    }

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [repoUrls.join("|")]);

  function getFor(repoUrl?: string): RepoStats | undefined {
    const key = repoKeyFromUrl(repoUrl);
    return key ? stats[key] : undefined;
  }

  return { getFor, loaded };
}
