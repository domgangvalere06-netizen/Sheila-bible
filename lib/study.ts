import type { TranslationId } from "./types";

export type HighlightColor = "" | "yellow" | "green" | "blue" | "pink";

export interface StudyRecord {
  id: string;
  reference: string;
  translation: TranslationId;
  text: string;
  bookmarked: boolean;
  highlight: HighlightColor;
  note: string;
  updatedAt: number;
}

const STORAGE_KEY = "selah:personal-study:v1";

type StudyStore = Record<string, StudyRecord>;

function storageKey(passageKey: string, translation: TranslationId) {
  return `${passageKey}:${translation}`;
}

/** Browser-local study storage. It is intentionally not presented as cloud/private account sync. */
export function readStudyRecord(
  passageKey: string,
  translation: TranslationId,
  fallback: StudyRecord,
): StudyRecord {
  if (typeof window === "undefined") return fallback;
  try {
    const store = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as StudyStore;
    return store[storageKey(passageKey, translation)] ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeStudyRecord(
  passageKey: string,
  translation: TranslationId,
  record: StudyRecord,
): void {
  if (typeof window === "undefined") return;
  try {
    const store = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as StudyStore;
    store[storageKey(passageKey, translation)] = record;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Storage may be unavailable or full; the current session still keeps the React state.
  }
}
