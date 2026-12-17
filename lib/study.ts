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
export const STUDY_UPDATED_EVENT = "selah:study-updated";

type StudyStore = Record<string, StudyRecord>;

function storageKey(passageKey: string, translation: TranslationId) {
  return `${passageKey}:${translation}`;
}

function readStore(): StudyStore {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as StudyStore;
  } catch {
    return {};
  }
}

export function listStudyRecords(): StudyRecord[] {
  return Object.values(readStore()).sort((a, b) => b.updatedAt - a.updatedAt);
}

/** Browser-local study storage. It is intentionally not presented as cloud/private account sync. */
export function readStudyRecord(
  passageKey: string,
  translation: TranslationId,
  fallback: StudyRecord,
): StudyRecord {
  return readStore()[storageKey(passageKey, translation)] ?? fallback;
}

export function writeStudyRecord(
  passageKey: string,
  translation: TranslationId,
  record: StudyRecord,
): void {
  if (typeof window === "undefined") return;
  try {
    const store = readStore();
    store[storageKey(passageKey, translation)] = record;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new Event(STUDY_UPDATED_EVENT));
  } catch {
    // Storage may be unavailable or full; the current session still keeps the React state.
  }
}

export function removeStudyRecord(id: string, translation: TranslationId): void {
  if (typeof window === "undefined") return;
  try {
    const store = readStore();
    delete store[`${id}:${translation}`];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new Event(STUDY_UPDATED_EVENT));
  } catch {
    // Keep the current page usable if storage is unavailable.
  }
}
