"use client";

import { useEffect, useMemo, useState } from "react";
import { DAILY_DEVOTIONALS } from "@/lib/devotionals";
import type { TranslationId } from "@/lib/types";
import type { UiLang } from "@/lib/ui-copy";
import type { Passage } from "@/lib/types";
import { PassageCard } from "./Cards";

function dayIndex(date: Date) {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const day = Math.floor((current - start) / 86400000);
  return day % DAILY_DEVOTIONALS.length;
}

export function DailyDevotional({ uiLang, translation }: { uiLang: UiLang; translation: TranslationId }) {
  const [today, setToday] = useState<Date | null>(null);
  const [passage, setPassage] = useState<Passage | null>(null);
  const [loading, setLoading] = useState(false);
  const fr = uiLang === "fr";

  useEffect(() => setToday(new Date()), []);

  const devotional = useMemo(() => {
    if (!today) return DAILY_DEVOTIONALS[0];
    return DAILY_DEVOTIONALS[dayIndex(today)];
  }, [today]);

  const reference = fr ? devotional.reference.fr : devotional.reference.en;
  const selectedTranslation = fr ? "LSG" : translation === "LSG" ? "KJV" : translation;

  useEffect(() => {
    let cancelled = false;
    setPassage(null);
    setLoading(true);
    fetch(`/api/verse?ref=${encodeURIComponent(reference)}&t=${selectedTranslation}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Verse unavailable");
        return (await response.json()) as Passage;
      })
      .then((result) => { if (!cancelled) setPassage(result); })
      .catch(() => { if (!cancelled) setPassage(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [reference, selectedTranslation]);

  return (
    <section aria-labelledby="daily-selah-title" className="mx-auto mt-10 max-w-xl rounded-3xl border border-accent/30 bg-surface p-5 text-left shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{fr ? "Selah du jour" : "Daily Selah"}</p>
        <p className="text-xs text-muted">{today ? today.toLocaleDateString(fr ? "fr-FR" : "en-US", { weekday: "long", month: "short", day: "numeric" }) : " "}</p>
      </div>
      <h2 id="daily-selah-title" className="mt-2 font-serif text-2xl text-ink">{devotional.title[uiLang]}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{devotional.reflection[uiLang]}</p>
      <div className="mt-4">
        {passage ? <PassageCard passage={passage} uiLang={uiLang} /> : (
          <div className="rounded-xl bg-surface-2 p-4">
            <p className="text-sm font-semibold text-accent">{reference}</p>
            <p className="mt-1 text-xs text-muted">{loading ? (fr ? "Chargement du passage…" : "Loading Scripture…") : (fr ? "Le texte biblique n’est pas disponible pour le moment." : "The Scripture text is temporarily unavailable.")}</p>
          </div>
        )}
      </div>
      <div className="mt-4 rounded-2xl bg-surface-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{fr ? "Prière" : "Prayer"}</p>
        <p className="mt-2 font-serif leading-relaxed text-ink">{devotional.prayer[uiLang]}</p>
      </div>
      <p className="mt-3 text-xs text-muted">{fr ? "Prends quelques minutes pour lire, méditer et prier." : "Take a few minutes to read, reflect and pray."}</p>
    </section>
  );
}
