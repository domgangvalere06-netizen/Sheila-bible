import type { Lang } from "./types";

export interface DailyDevotional {
  id: string;
  reference: { en: string; fr: string };
  title: Record<Lang, string>;
  reflection: Record<Lang, string>;
  prayer: Record<Lang, string>;
}

export const DAILY_DEVOTIONALS: DailyDevotional[] = [
  {
    id: "stillness",
    reference: { en: "Psalm 46:10", fr: "Psaume 46:10" },
    title: { en: "Be still and know", fr: "S’arrêter et reconnaître Dieu" },
    reflection: {
      en: "Stillness is not giving up. It is making room to remember that God is present even when life feels loud. Take one quiet moment today before you rush into the next thing.",
      fr: "S’arrêter ne signifie pas abandonner. C’est faire de la place pour se rappeler que Dieu est présent, même lorsque tout semble bruyant. Prends aujourd’hui un instant de calme avant de passer à la suite.",
    },
    prayer: {
      en: "Lord, quiet my heart. Help me trust Your presence and take today's next step with peace. Amen.",
      fr: "Seigneur, apaise mon cœur. Aide-moi à faire confiance à ta présence et à avancer aujourd’hui avec paix. Amen.",
    },
  },
  {
    id: "strength",
    reference: { en: "Isaiah 40:31", fr: "Ésaïe 40:31" },
    title: { en: "Strength for today", fr: "La force pour aujourd’hui" },
    reflection: {
      en: "You do not have to manufacture strength for every season. Waiting on God can renew your perspective and help you keep moving without pretending that you are never tired.",
      fr: "Tu n’as pas besoin de produire toi-même toute la force nécessaire pour chaque saison. Attendre en Dieu peut renouveler ton regard et t’aider à avancer sans prétendre que tu n’es jamais fatigué.",
    },
    prayer: {
      en: "God, renew my strength. Teach me to wait with hope and walk faithfully today. Amen.",
      fr: "Mon Dieu, renouvelle mes forces. Apprends-moi à attendre avec espérance et à marcher fidèlement aujourd’hui. Amen.",
    },
  },
  {
    id: "wisdom",
    reference: { en: "James 1:5", fr: "Jacques 1:5" },
    title: { en: "Ask for wisdom", fr: "Demander la sagesse" },
    reflection: {
      en: "Not every decision becomes clear immediately. Scripture invites us to ask God for wisdom. Name one decision before Him today, then take time to listen, learn and seek wise counsel.",
      fr: "Toutes les décisions ne deviennent pas claires immédiatement. L’Écriture nous invite à demander la sagesse à Dieu. Présente-lui une décision aujourd’hui, puis prends le temps d’écouter, d’apprendre et de chercher un conseil avisé.",
    },
    prayer: {
      en: "Father, give me wisdom for the choices before me. Help me act with humility and discernment. Amen.",
      fr: "Père, donne-moi la sagesse pour les choix qui se présentent à moi. Aide-moi à agir avec humilité et discernement. Amen.",
    },
  },
  {
    id: "peace",
    reference: { en: "John 14:27", fr: "Jean 14:27" },
    title: { en: "Receive His peace", fr: "Accueillir sa paix" },
    reflection: {
      en: "Peace is not always the absence of difficulty. Jesus offers a peace that can steady your heart in the middle of uncertainty. Pause and identify what you need to place in His hands today.",
      fr: "La paix n’est pas toujours l’absence de difficultés. Jésus offre une paix qui peut affermir ton cœur au milieu de l’incertitude. Fais une pause et identifie ce que tu as besoin de remettre entre ses mains aujourd’hui.",
    },
    prayer: {
      en: "Jesus, receive my worries. Let Your peace guard my heart and shape the way I respond today. Amen.",
      fr: "Jésus, je te confie mes inquiétudes. Que ta paix garde mon cœur et guide mes réactions aujourd’hui. Amen.",
    },
  },
  {
    id: "purpose",
    reference: { en: "Proverbs 3:5-6", fr: "Proverbes 3:5-6" },
    title: { en: "Trust the next step", fr: "Faire confiance pour le prochain pas" },
    reflection: {
      en: "You may not see the whole road, but you can bring your plans and questions to God. Faithfulness often looks like taking the next honest step instead of demanding to know every detail.",
      fr: "Tu ne vois peut-être pas tout le chemin, mais tu peux présenter tes projets et tes questions à Dieu. La fidélité consiste souvent à faire le prochain pas avec sincérité, sans exiger de tout connaître à l’avance.",
    },
    prayer: {
      en: "Lord, guide my choices. Help me trust You with what I cannot yet see. Amen.",
      fr: "Seigneur, guide mes choix. Aide-moi à te faire confiance pour ce que je ne vois pas encore. Amen.",
    },
  },
  {
    id: "love",
    reference: { en: "1 Corinthians 13:4-7", fr: "1 Corinthiens 13:4-7" },
    title: { en: "Practise patient love", fr: "Mettre l’amour patient en pratique" },
    reflection: {
      en: "Love becomes visible in ordinary choices: patience, kindness, truth and perseverance. Choose one relationship today and consider one practical way to show care without seeking recognition.",
      fr: "L’amour se manifeste dans les choix ordinaires : la patience, la bonté, la vérité et la persévérance. Pense aujourd’hui à une relation et choisis une manière concrète de témoigner de l’attention, sans chercher à être remarqué.",
    },
    prayer: {
      en: "God, shape my words and actions with patient love. Help me treat others with grace. Amen.",
      fr: "Mon Dieu, façonne mes paroles et mes actes par un amour patient. Aide-moi à traiter les autres avec grâce. Amen.",
    },
  },
  {
    id: "hope",
    reference: { en: "Romans 15:13", fr: "Romains 15:13" },
    title: { en: "Hold on to hope", fr: "S’attacher à l’espérance" },
    reflection: {
      en: "Hope is more than positive thinking. It grows as we trust the God of hope. Whatever this week has carried, make space today to remember one sign of His faithfulness.",
      fr: "L’espérance est plus qu’une pensée positive. Elle grandit lorsque nous faisons confiance au Dieu de l’espérance. Quels que soient les défis de cette semaine, prends un moment pour te rappeler un signe de sa fidélité.",
    },
    prayer: {
      en: "God of hope, fill me with joy and peace as I trust in You. Help hope overflow into my words and actions. Amen.",
      fr: "Dieu de l’espérance, remplis-moi de joie et de paix alors que je place ma confiance en toi. Que cette espérance déborde dans mes paroles et mes actes. Amen.",
    },
  },
];
