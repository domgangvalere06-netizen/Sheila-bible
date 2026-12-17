"use client";

import { useEffect, useState } from "react";
import { READING_PLANS, type ReadingPlan } from "@/lib/reading-plans";
import type { UiLang } from "@/lib/ui-copy";

type Progress = Record<string, number[]>;

const STORAGE_KEY = "selah:reading-progress:v1";

function loadProgress(): Progress {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as Progress;
  } catch {
    return {};
  }
}

function saveProgress(progress: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // The reading plan remains usable for this session if storage is unavailable.
  }
}

export function ReadingPlans({ uiLang = "en" }: { uiLang?: UiLang }) {
  const fr = uiLang === "fr";
  const [progress, setProgress] = useState<Progress>({});
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => setProgress(loadProgress()), []);

  const activePlan = READING_PLANS.find((plan) => plan.id === selected) ?? null;
  const completedFor = (plan: ReadingPlan) => progress[plan.id] ?? [];
  const toggleDay = (plan: ReadingPlan, day: number) => {
    setProgress((current) => {
      const done = new Set(current[plan.id] ?? []);
      if (done.has(day)) done.delete(day);
      else done.add(day);
      const next = { ...current, [plan.id]: [...done].sort((a, b) => a - b) };
      saveProgress(next);
      return next;
    });
  };

  if (activePlan) {
    const done = completedFor(activePlan);
    const percent = Math.round((done.length / activePlan.duration) * 100);
    return (
      <section className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <button type="button" onClick={() => setSelected(null)} className="mb-3 text-sm font-medium text-accent hover:underline">← {fr ? "Tous les plans" : "All reading plans"}</button>
            <h2 className="font-serif text-2xl text-ink">{activePlan.title}</h2>
            <p className="mt-1 text-sm text-muted">{activePlan.description}</p>
          </div>
          <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1.5 text-sm font-semibold text-ink">{done.length}/{activePlan.duration}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${percent}%` }} />
        </div>
        <p className="text-xs text-muted">{percent}% {fr ? "terminé · Ta progression est enregistrée sur cet appareil." : "completed · Your progress is saved on this device."}</p>
        <div className="space-y-3">
          {activePlan.days.map((item) => {
            const checked = done.includes(item.day);
            return (
              <article key={item.day} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleDay(activePlan, item.day)}
                  aria-label={`Mark day ${item.day} complete`}
                  className="mt-1 h-4 w-4 accent-[var(--accent)]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">{fr ? "Jour" : "Day"} {item.day}</p>
                  <h3 className={`mt-0.5 font-semibold ${checked ? "text-muted line-through" : "text-ink"}`}>{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{item.reference}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.reflection}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-serif text-2xl text-ink">{fr ? "Plans de lecture" : "Reading plans"}</h2>
        <p className="mt-1 text-sm text-muted">{fr ? "Choisis un parcours guidé et suis les jours que tu termines." : "Choose a guided journey and track the days you complete."}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {READING_PLANS.map((plan) => {
          const completed = completedFor(plan).length;
          const percent = Math.round((completed / plan.duration) * 100);
          return (
            <button key={plan.id} type="button" onClick={() => setSelected(plan.id)} className="rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-accent/60">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">{plan.duration} {fr ? "jours" : "days"}</span>
                <span className="text-xs text-muted">{completed}/{plan.duration} {fr ? "terminés" : "completed"}</span>
              </div>
              <h3 className="mt-2 font-serif text-xl text-ink">{plan.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{plan.description}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
              </div>
              <p className="mt-3 text-sm font-semibold text-accent">{fr ? "Ouvrir le plan →" : "Open plan →"}</p>
            </button>
          );
        })}
      </div>
      <p className="text-xs leading-relaxed text-muted">{fr ? "Ces plans proposent des références bibliques et des pistes de réflexion. Ils ne remplacent pas la lecture du texte biblique lui-même." : "These plans provide Scripture references and reflection prompts. They do not replace reading the Bible text itself."}</p>
    </section>
  );
}
