import { useCallback, useEffect, useState } from "react";

type Saved = {
  downloaded: string[];
  checks: Record<string, string[]>;
};

const KEY = "ready-desk";
const EMPTY: Saved = { downloaded: [], checks: {} };

function read(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Saved>;
    return {
      downloaded: Array.isArray(parsed.downloaded) ? parsed.downloaded.filter((x) => typeof x === "string") : [],
      checks: parsed.checks && typeof parsed.checks === "object" ? parsed.checks : {},
    };
  } catch {
    return EMPTY;
  }
}

export function useProgress() {
  const [saved, setSaved] = useState<Saved>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSaved(read());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(saved));
  }, [ready, saved]);

  const markDownloaded = useCallback((slug: string) => {
    setSaved((current) =>
      current.downloaded.includes(slug)
        ? current
        : { ...current, downloaded: [...current.downloaded, slug] },
    );
  }, []);

  const toggleCheck = useCallback((slug: string, id: string) => {
    setSaved((current) => {
      const cur = current.checks[slug] ?? [];
      const next = cur.includes(id) ? cur.filter((item) => item !== id) : [...cur, id];
      return { ...current, checks: { ...current.checks, [slug]: next } };
    });
  }, []);

  return { ready, ...saved, markDownloaded, toggleCheck };
}
