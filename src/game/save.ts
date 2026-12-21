import type { Save } from "./types";

const KEY = "uptime-save-v1";
const BAK = "uptime-save-bak";

export function readSave(): Save | null {
  if (typeof localStorage === "undefined") return null;
  try {
    return parseSave(localStorage.getItem(KEY) ?? "");
  } catch {
    return null;
  }
}

export function parseSave(raw: string): Save | null {
  try {
    const data = JSON.parse(raw) as Save;
    if (!data || data.version !== 1 || !Array.isArray(data.servers) || !Array.isArray(data.lines)) return null;
    return data;
  } catch {
    return null;
  }
}

export function writeSave(save: Save): void {
  if (typeof localStorage === "undefined") return;
  try {
    const prev = localStorage.getItem(KEY);
    if (prev) localStorage.setItem(BAK, prev);
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    /* private mode or quota — the session still runs */
  }
}

export function downloadSave(save: Save): void {
  const blob = new Blob([JSON.stringify(save)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "uptime-partie.json";
  a.click();
  URL.revokeObjectURL(url);
}
