export type UiLang = "en" | "fr";

export const UI_COPY = {
  en: {
    language: "Interface language", myStudy: "My Study", preacher: "Preacher", scripture: "Scripture",
    homeTitle: "What's on your heart?", homeIntro: "Tell me how you feel, or the part of a verse you remember. I'll find the scripture",
    homeTeaching: " and bring you a short word from it.", searchPlaceholder: "Describe a feeling or the verse you half remember…",
    preacherPlaceholder: "Tell me what you're going through…", listening: "Listening… speak freely",
    stopListening: "Stop listening", speak: "Speak", send: "Send", searching: "Searching the scriptures",
    searchingShort: "Searching", preacherPreparing: "The preacher is preparing your word", aWord: "A word for you",
    listenWord: "Listen to this word", showTranscript: "Show transcript", hideTranscript: "Hide transcript",
    moreScriptures: "More scriptures for this", hideScriptures: "Hide scriptures", music: "Keys",
    copy: "Copy", copied: "Copied",
    scriptureFooter: "Scripture is quoted exactly from public-domain Bibles (KJV, BSB, Louis Segond). Teachings are AI-generated: weigh them against the Word, and keep walking with your church family.",
    findHelp: "I couldn't find a scripture for that. Try saying it another way."
  },
  fr: {
    language: "Langue de l’interface", myStudy: "Mon étude", preacher: "Prédication", scripture: "Écritures",
    homeTitle: "Qu’y a-t-il sur ton cœur ?", homeIntro: "Dis-moi ce que tu ressens ou le passage biblique dont tu te souviens. Je trouverai le verset",
    homeTeaching: " et t’en proposerai une courte méditation.", searchPlaceholder: "Décris ce que tu ressens ou le verset dont tu te souviens…",
    preacherPlaceholder: "Raconte-moi ce que tu traverses…", listening: "J’écoute… parle librement",
    stopListening: "Arrêter l’écoute", speak: "Parler", send: "Envoyer", searching: "Recherche des passages bibliques",
    searchingShort: "Recherche en cours", preacherPreparing: "La prédication est en préparation", aWord: "Une parole pour toi",
    listenWord: "Écouter cette parole", showTranscript: "Afficher le texte", hideTranscript: "Masquer le texte",
    moreScriptures: "Autres passages", hideScriptures: "Masquer les passages", music: "Musique",
    copy: "Copier", copied: "Copié",
    scriptureFooter: "Les passages bibliques sont cités à partir de traductions du domaine public (KJV, BSB, Louis Segond). Les méditations sont générées par IA : vérifie-les à la lumière de la Parole et continue ton cheminement avec ta communauté chrétienne.",
    findHelp: "Je n’ai pas trouvé de passage correspondant. Essaie de le décrire autrement."
  }
} as const;
