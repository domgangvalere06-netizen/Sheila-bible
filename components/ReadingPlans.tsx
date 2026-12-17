"use client";

import { useEffect, useState } from "react";
import { READING_PLANS, type ReadingPlan } from "@/lib/reading-plans";
import type { UiLang } from "@/lib/ui-copy";
import { READING_PROGRESS_UPDATED_EVENT } from "@/lib/study-backup";

type Progress = Record<string, number[]>;

const FR_PLAN_COPY: Record<string, { title: string; description: string; days: Record<number, [string, string]> }> = {
  "prayer-7": {
    title: "7 jours de prière",
    description: "Construis une habitude simple de dialogue avec Dieu et d’écoute de sa Parole.",
    days: {
      1: ["Venir à Dieu avec sincérité", "Présente à Dieu tes pensées et tes émotions."],
      2: ["Apprendre à prier", "Observe les priorités dans la prière enseignée par Jésus."],
      3: ["Demander avec confiance", "Transforme une inquiétude en une prière précise."],
      4: ["Prier pour la sagesse", "Demande à Dieu sa sagesse pour une décision."],
      5: ["Prier pour les autres", "Prie pour une personne qui a besoin d’encouragement."],
      6: ["Persévérer dans la prière", "Médite sur la persévérance."],
      7: ["Rendre grâce", "Note trois sujets de reconnaissance."]
    }
  },
  "gospel-30": {
    title: "30 jours dans les Évangiles",
    description: "Parcours les moments clés de la vie, de l’enseignement, de la mort et de la résurrection de Jésus.",
    days: {
      1: ["La Parole devient chair", "Que révèle ce passage au sujet de Jésus ?"],
      2: ["Un nouveau commencement", "À quoi Jésus appelle-t-il les personnes ?"],
      3: ["Une nouvelle manière de vivre", "Choisis un enseignement à mettre en pratique aujourd’hui."],
      4: ["Aimer ses ennemis", "Dans quelle situation peux-tu répondre avec grâce ?"],
      5: ["Prière et confiance", "Quelle inquiétude peux-tu remettre à Dieu ?"],
      6: ["Bâtir sur le roc", "Que signifie mettre en pratique les paroles de Jésus ?"],
      7: ["Jésus guérit", "Qui a besoin de compassion plutôt que de jugement ?"],
      8: ["La parabole du semeur", "Qu’est-ce qui aide la Parole de Dieu à prendre racine en toi ?"],
      9: ["La paix dans la tempête", "Quelle tempête dois-tu confier à Jésus ?"],
      10: ["Pour vous, qui suis-je ?", "Médite sur ta compréhension de Jésus."],
      11: ["Le bon Samaritain", "Qui est ton prochain aujourd’hui ?"],
      12: ["Apprendre à écouter", "Fais de la place pour écouter Jésus."],
      13: ["Le fils perdu", "Que t’enseigne cette histoire sur l’accueil de Dieu ?"],
      14: ["La brebis perdue", "Quelle valeur Dieu accorde-t-il à ceux qui se sentent perdus ?"],
      15: ["Le riche insensé", "Autour de quoi ta vie est-elle organisée ?"],
      16: ["La porte étroite", "À quoi ressemble une réponse fidèle ?"],
      17: ["L’eau vive", "Quelle soif apportes-tu à Jésus ?"],
      18: ["Une nouvelle naissance", "Que dit Jésus au sujet d’une vie nouvelle ?"],
      19: ["Le pain de vie", "Que signifie venir à Jésus ?"],
      20: ["Le bon berger", "Comment Jésus prend-il soin des siens ?"],
      21: ["Le chemin, la vérité et la vie", "Quelle promesse de Jésus t’encourage ?"],
      22: ["Le cep et les sarments", "Qu’est-ce qui t’aide à demeurer en Christ ?"],
      23: ["Jésus lave les pieds", "Comment peux-tu servir quelqu’un avec humilité ?"],
      24: ["Une prière pour les siens", "Que remarques-tu dans la prière de Jésus ?"],
      25: ["La croix", "Médite en silence sur l’amour manifesté à la croix."],
      26: ["La mise au tombeau", "Médite sur la fidélité de ceux qui ont pris soin de Jésus."],
      27: ["La résurrection", "Que signifie la résurrection pour ton espérance ?"],
      28: ["Jésus ressuscité", "Dans quel domaine as-tu besoin que ta compréhension s’ouvre ?"],
      29: ["La grande mission", "Qui peux-tu encourager avec la bonne nouvelle ?"],
      30: ["Envoyé avec un but", "À quoi pourrait ressembler le fait de suivre Jésus cette semaine ?"]
    }
  },
  "growth-21": {
    title: "21 jours de croissance spirituelle",
    description: "Explore des habitudes de foi : les Écritures, le caractère, les relations, le service et l’espérance.",
    days: {
      1: ["Commencer avec Dieu", "Qu’est-ce qui oriente le cours de ta vie ?"],
      2: ["Renouveler son intelligence", "Nomme une façon de penser que tu souhaites voir renouvelée par Dieu."],
      3: ["Demander la sagesse", "Dans quel domaine dois-tu faire davantage confiance à Dieu ?"],
      4: ["Vivre selon la Parole", "Mets en pratique une chose que tu as lue."],
      5: ["Grandir dans l’amour", "Choisis une manière concrète d’aimer quelqu’un."],
      6: ["Pratiquer le pardon", "Quel pas vers le pardon peux-tu faire aujourd’hui ?"],
      7: ["Se reposer en Dieu", "Confie un fardeau à Jésus."],
      8: ["Marcher par la foi", "À quoi ressemble la confiance en Dieu dans ta situation ?"],
      9: ["Choisir le courage", "Dans quel domaine as-tu besoin de courage pour obéir ?"],
      10: ["Grandir à travers les épreuves", "Que peut produire la persévérance en toi ?"],
      11: ["Veiller sur ses paroles", "Comment tes paroles peuvent-elles édifier quelqu’un ?"],
      12: ["Choisir l’humilité", "Comment peux-tu faire passer une autre personne avant toi ?"],
      13: ["Vivre avec générosité", "Que peux-tu donner librement aujourd’hui ?"],
      14: ["Servir avec fidélité", "Quel don peux-tu utiliser pour servir les autres ?"],
      15: ["Tenir ferme", "Quelle partie de l’armure de Dieu dois-tu garder à l’esprit ?"],
      16: ["Garder l’espérance", "Quelle vérité te donne de l’espérance dans les difficultés ?"],
      17: ["Porter de bons fruits", "Quel fruit de l’Esprit souhaites-tu mettre en pratique ?"],
      18: ["Construire une communauté saine", "Qui peux-tu encourager cette semaine ?"],
      19: ["Être une lumière", "Comment tes actes peuvent-ils orienter les autres vers Dieu ?"],
      20: ["Courir avec persévérance", "Que dois-tu abandonner pour continuer à avancer ?"],
      21: ["Continuer à grandir", "Choisis une habitude à poursuivre au-delà de ces 21 jours."]
    }
  }
};

function localizedPlan(plan: ReadingPlan, fr: boolean): ReadingPlan {
  if (!fr) return plan;
  const translated = FR_PLAN_COPY[plan.id];
  if (!translated) return plan;
  return {
    ...plan,
    title: translated.title,
    description: translated.description,
    days: plan.days.map((item) => {
      const copy = translated.days[item.day];
      return copy ? { ...item, title: copy[0], reflection: copy[1] } : item;
    }),
  };
}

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

  useEffect(() => {
    const refresh = () => setProgress(loadProgress());
    refresh();
    window.addEventListener(READING_PROGRESS_UPDATED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(READING_PROGRESS_UPDATED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const activePlanSource = READING_PLANS.find((plan) => plan.id === selected) ?? null;
  const activePlan = activePlanSource ? localizedPlan(activePlanSource, fr) : null;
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
                  aria-label={fr ? `Marquer le jour ${item.day} comme terminé` : `Mark day ${item.day} complete`}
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
        {READING_PLANS.map((sourcePlan) => {
          const plan = localizedPlan(sourcePlan, fr);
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
