"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { listStudyRecords, removeStudyRecord, STUDY_UPDATED_EVENT, type StudyRecord } from "@/lib/study";
import { ReadingPlans } from "./ReadingPlans";
import type { UiLang } from "@/lib/ui-copy";
import { createStudyBackup, restoreStudyBackup } from "@/lib/study-backup";

type Filter = "all" | "bookmarks" | "notes";
type WorkspaceTab = "library" | "plans";

export function StudyLibrary({ onBack, uiLang }: { onBack: () => void; uiLang: UiLang }) {
  const fr = uiLang === "fr";
  const [records, setRecords] = useState<StudyRecord[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>("library");
  const backupInput = useRef<HTMLInputElement>(null);
  const [backupMessage, setBackupMessage] = useState("");

  const exportBackup = () => {
    try {
      const blob = new Blob([createStudyBackup(records)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `selah-bible-study-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setBackupMessage(fr ? "Sauvegarde téléchargée." : "Backup downloaded.");
    } catch {
      setBackupMessage(fr ? "Impossible de créer la sauvegarde." : "Could not create the backup.");
    }
  };

  const importBackup = async (file?: File) => {
    if (!file) return;
    try {
      const result = restoreStudyBackup(await file.text());
      setRecords(listStudyRecords());
      setBackupMessage(fr
        ? `Importation terminée : ${result.records} note(s)/passage(s) et ${result.planDays} jour(s) de lecture ajoutés.`
        : `Import complete: ${result.records} study record(s) and ${result.planDays} reading day(s) added.`);
    } catch (error) {
      setBackupMessage(error instanceof Error ? error.message : (fr ? "Échec de l’importation." : "Import failed."));
    } finally {
      if (backupInput.current) backupInput.current.value = "";
    }
  };

  useEffect(() => {
    const refresh = () => setRecords(listStudyRecords());
    refresh();
    window.addEventListener(STUDY_UPDATED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(STUDY_UPDATED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const visible = useMemo(() => records.filter((record) => {
    if (filter === "bookmarks") return record.bookmarked;
    if (filter === "notes") return Boolean(record.note.trim());
    return record.bookmarked || Boolean(record.note.trim()) || Boolean(record.highlight);
  }), [records, filter]);

  const counts = {
    all: records.filter((record) => record.bookmarked || record.note.trim() || record.highlight).length,
    bookmarks: records.filter((record) => record.bookmarked).length,
    notes: records.filter((record) => record.note.trim()).length,
  };

  return (
    <section className="mx-auto w-full max-w-3xl space-y-6 py-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{fr ? "Espace personnel" : "Personal workspace"}</p>
          <h1 className="mt-1 font-serif text-3xl text-ink">{fr ? "Mon étude biblique" : "My Bible study"}</h1>
          <p className="mt-2 text-sm text-muted">{fr ? "Tes passages enregistrés, surlignages et notes d’étude sur cet appareil." : "Your saved passages, highlights and study notes on this device."}</p>
        </div>
        <button type="button" onClick={onBack} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-2">
          {fr ? "Retour à Selah" : "Back to Selah"}
        </button>
      </div>

      <div className="flex gap-2 border-b border-line pb-3" role="tablist" aria-label={fr ? "Espace personnel" : "Personal workspace"}>
        <button type="button" role="tab" aria-selected={workspaceTab === "library"} onClick={() => setWorkspaceTab("library")} className={`rounded-full px-4 py-2 text-sm font-medium ${workspaceTab === "library" ? "bg-accent text-accent-ink" : "text-muted hover:bg-surface-2"}`}>{fr ? "Ma bibliothèque" : "My Library"}</button>
        <button type="button" role="tab" aria-selected={workspaceTab === "plans"} onClick={() => setWorkspaceTab("plans")} className={`rounded-full px-4 py-2 text-sm font-medium ${workspaceTab === "plans" ? "bg-accent text-accent-ink" : "text-muted hover:bg-surface-2"}`}>{fr ? "Plans de lecture" : "Reading Plans"}</button>
      </div>

      {workspaceTab === "plans" ? <ReadingPlans uiLang={uiLang} /> : (
      <>
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface p-3">
        <button type="button" onClick={exportBackup} className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink">
          {fr ? "Exporter ma sauvegarde" : "Export my backup"}
        </button>
        <button type="button" onClick={() => backupInput.current?.click()} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-2">
          {fr ? "Importer une sauvegarde" : "Import a backup"}
        </button>
        <input ref={backupInput} type="file" accept=".json,application/json" className="hidden" onChange={(event) => void importBackup(event.target.files?.[0])} />
        <p className="basis-full text-xs leading-relaxed text-muted">
          {fr ? "L’importation fusionne les données et conserve les notes les plus récentes. La sauvegarde JSON contient tes notes en clair : garde ce fichier dans un endroit privé." : "Import merges data and keeps the newest notes. The JSON backup contains readable notes: keep the file somewhere private."}
        </p>
        {backupMessage && <p className="basis-full text-xs font-medium text-accent" role="status">{backupMessage}</p>}
      </div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={fr ? "Filtres de la bibliothèque d’étude" : "Study library filters"}>
        {([
          ["all", fr ? "Tout" : "All", counts.all],
          ["bookmarks", fr ? "Favoris" : "Bookmarks", counts.bookmarks],
          ["notes", fr ? "Notes" : "Notes", counts.notes],
        ] as const).map(([value, label, count]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={filter === value}
            onClick={() => setFilter(value)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${filter === value ? "border-accent bg-accent-soft text-ink" : "border-line text-muted hover:text-ink"}`}
          >
            {label} <span className="ml-1 opacity-70">{count}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center">
          <p className="font-serif text-xl text-ink">{fr ? "Ta bibliothèque d’étude t’attend" : "Your study library is waiting"}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {fr ? "Enregistre un passage, ajoute un surlignage ou écris une note. Tu pourras le retrouver ici plus tard." : "Save a passage, add a highlight or write a note. It will appear here so you can return to it later."}
          </p>
          <button type="button" onClick={onBack} className="mt-5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink">
            {fr ? "Trouver un passage" : "Find a scripture"}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((record) => (
            <article key={record.id} className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold text-accent">{record.reference} <span className="font-normal text-muted">· {record.translation}</span></h2>
                <div className="flex items-center gap-2 text-xs text-muted">
                  {record.bookmarked && <span>★ {fr ? "En favori" : "Bookmarked"}</span>}
                  {record.highlight && <span className="rounded-full bg-surface-2 px-2 py-1 capitalize">{record.highlight} {fr ? "surlignage" : "highlight"}</span>}
                </div>
              </div>
              <blockquote className="mt-3 font-serif text-lg leading-relaxed text-ink">{record.text}</blockquote>
              {record.note.trim() && (
                <div className="mt-4 rounded-xl bg-surface-2 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">{fr ? "Ma note" : "My note"}</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink">{record.note}</p>
                </div>
              )}
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(fr ? `Retirer ${record.reference} de ta bibliothèque sur cet appareil ?` : `Remove ${record.reference} from your study library on this device?`)) {
                      removeStudyRecord(record.id.split(":").slice(0, -1).join(":"), record.translation);
                    }
                  }}
                  className="rounded-full px-3 py-1.5 text-sm text-muted hover:bg-surface-2 hover:text-care"
                >
                  {fr ? "Retirer de la bibliothèque" : "Remove from library"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="text-xs leading-relaxed text-muted">
        {fr ? "Cette bibliothèque est enregistrée dans ce navigateur et sur cet appareil. Elle n’est pas encore synchronisée avec un compte ni sauvegardée en ligne." : "This library is stored in this browser on this device. It is not yet synced to an account or backed up online."}
      </p>
      </>
      )}
    </section>
  );
}
