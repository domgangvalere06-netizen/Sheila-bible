import type { StudyRecord } from "./study";
import type { TranslationId } from "./types";

const STUDY_STORAGE_KEY = "selah:personal-study:v1";
const PROGRESS_STORAGE_KEY = "selah:reading-progress:v1";
export const READING_PROGRESS_UPDATED_EVENT = "selah:reading-progress-updated";

type Progress = Record<string, number[]>;
type Backup = {
  format: "selah-bible-study-backup";
  version: 1;
  exportedAt: string;
  records: StudyRecord[];
  readingProgress: Progress;
};

const PLAN_LENGTHS: Record<string, number> = {
  "prayer-7": 7,
  "gospel-30": 30,
  "growth-21": 21,
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readProgress(): Progress {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) ?? "{}");
    if (!isObject(value)) return {};
    const result: Progress = {};
    for (const [planId, days] of Object.entries(value)) {
      const length = PLAN_LENGTHS[planId];
      if (!length || !Array.isArray(days)) continue;
      result[planId] = [...new Set(days.filter((day): day is number =>
        Number.isInteger(day) && day >= 1 && day <= length
      ))].sort((a, b) => a - b);
    }
    return result;
  } catch {
    return {};
  }
}

export function createStudyBackup(records: StudyRecord[]): string {
  const backup: Backup = {
    format: "selah-bible-study-backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    records,
    readingProgress: readProgress(),
  };
  return JSON.stringify(backup, null, 2);
}

function validateRecord(value: unknown): value is StudyRecord {
  if (!isObject(value)) return false;
  const translation = value.translation;
  if (translation !== "KJV" && translation !== "BSB" && translation !== "LSG") return false;
  const id = value.id;
  return typeof id === "string" &&
    id.length > 0 && id.length <= 200 && id.endsWith(`:${translation}`) &&
    typeof value.reference === "string" && value.reference.length > 0 && value.reference.length <= 160 &&
    typeof value.text === "string" && value.text.length <= 100000 &&
    typeof value.bookmarked === "boolean" &&
    (value.highlight === "" || value.highlight === "yellow" || value.highlight === "green" ||
      value.highlight === "blue" || value.highlight === "pink") &&
    typeof value.note === "string" && value.note.length <= 20000 &&
    typeof value.updatedAt === "number" && Number.isFinite(value.updatedAt) && value.updatedAt >= 0;
}

function validateProgress(value: unknown): Progress | null {
  if (!isObject(value)) return null;
  const result: Progress = {};
  for (const [planId, days] of Object.entries(value)) {
    const length = PLAN_LENGTHS[planId];
    if (!length || !Array.isArray(days) || days.some((day) =>
      !Number.isInteger(day) || (day as number) < 1 || (day as number) > length
    )) return null;
    result[planId] = [...new Set(days as number[])].sort((a, b) => a - b);
  }
  return result;
}

export function restoreStudyBackup(contents: string): { records: number; planDays: number } {
  if (contents.length > 5_000_000) throw new Error("This backup is too large (maximum 5 MB).");
  let parsed: unknown;
  try {
    parsed = JSON.parse(contents);
  } catch {
    throw new Error("The selected file is not valid JSON.");
  }
  if (!isObject(parsed) || parsed.format !== "selah-bible-study-backup" || parsed.version !== 1) {
    throw new Error("This file is not a supported Selah Bible backup.");
  }
  if (!Array.isArray(parsed.records) || parsed.records.length > 10000 || !parsed.records.every(validateRecord)) {
    throw new Error("The backup contains invalid study records. No data was imported.");
  }
  const importedProgress = validateProgress(parsed.readingProgress);
  if (!importedProgress) throw new Error("The backup contains invalid reading progress. No data was imported.");

  const currentRecords: Record<string, StudyRecord> = {};
  try {
    const current: unknown = JSON.parse(window.localStorage.getItem(STUDY_STORAGE_KEY) ?? "{}");
    if (isObject(current)) {
      for (const [key, value] of Object.entries(current)) {
        if (validateRecord(value)) currentRecords[key] = value;
      }
    }
  } catch {
    // A malformed local store is treated as empty; the imported backup remains validated.
  }

  let importedRecords = 0;
  for (const record of parsed.records) {
    const existing = currentRecords[record.id];
    if (!existing || record.updatedAt > existing.updatedAt) {
      currentRecords[record.id] = record;
      importedRecords += 1;
    }
  }

  const mergedProgress = readProgress();
  let importedDays = 0;
  for (const [planId, days] of Object.entries(importedProgress)) {
    const merged = new Set(mergedProgress[planId] ?? []);
    for (const day of days) {
      if (!merged.has(day)) importedDays += 1;
      merged.add(day);
    }
    mergedProgress[planId] = [...merged].sort((a, b) => a - b);
  }

  try {
    window.localStorage.setItem(STUDY_STORAGE_KEY, JSON.stringify(currentRecords));
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(mergedProgress));
  } catch {
    throw new Error("Your browser could not save the backup. Check available storage and try again.");
  }

  window.dispatchEvent(new Event("selah:study-updated"));
  window.dispatchEvent(new Event(READING_PROGRESS_UPDATED_EVENT));
  return { records: importedRecords, planDays: importedDays };
}
